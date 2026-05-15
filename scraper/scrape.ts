import { chromium, type Browser, type Page } from 'playwright';
import type { Article } from './types.js';

const SA_BASE = 'https://seekingalpha.com';
const TRENDING_URL = `${SA_BASE}/market-news`;

const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

async function newPage(browser: Browser): Promise<Page> {
  const context = await browser.newContext({
    userAgent: USER_AGENT,
    viewport: { width: 1366, height: 900 },
    locale: 'en-US',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(30_000);
  return page;
}

async function dismissBanners(page: Page): Promise<void> {
  for (const sel of [
    'button:has-text("Accept")',
    'button:has-text("I Agree")',
    'button[aria-label="Close"]',
  ]) {
    const el = page.locator(sel).first();
    if (await el.isVisible().catch(() => false)) {
      await el.click().catch(() => {});
    }
  }
}

export async function scrapeTrendingTickers(
  topN: number,
  articlesPerTicker: number,
): Promise<Map<string, Article[]>> {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await newPage(browser);

    process.stderr.write(`Loading ${TRENDING_URL}...\n`);
    await page.goto(TRENDING_URL, { waitUntil: 'domcontentloaded' });
    await dismissBanners(page);
    await page.waitForTimeout(2_500);

    const tickerCounts = await page.evaluate(() => {
      const counts = new Map<string, number>();
      const links = document.querySelectorAll('a[href^="/symbol/"]');
      links.forEach((a) => {
        const m = a.getAttribute('href')?.match(/^\/symbol\/([A-Z0-9.\-]{1,8})(?:\/|$)/);
        if (m) {
          const t = m[1];
          counts.set(t, (counts.get(t) ?? 0) + 1);
        }
      });
      return Array.from(counts.entries());
    });

    const trending = tickerCounts
      .sort((a, b) => b[1] - a[1])
      .slice(0, topN)
      .map(([t]) => t);

    if (trending.length === 0) {
      throw new Error(
        'No trending tickers extracted. Seeking Alpha may be blocking the request (Cloudflare) or the page layout changed.',
      );
    }

    process.stderr.write(`Trending tickers: ${trending.join(', ')}\n`);

    const results = new Map<string, Article[]>();
    for (const ticker of trending) {
      process.stderr.write(`  fetching news for ${ticker}...\n`);
      const articles = await scrapeTickerArticles(page, ticker, articlesPerTicker);
      results.set(ticker, articles);
      await page.waitForTimeout(1_500);
    }

    return results;
  } finally {
    await browser.close();
  }
}

async function scrapeTickerArticles(
  page: Page,
  ticker: string,
  limit: number,
): Promise<Article[]> {
  const url = `${SA_BASE}/symbol/${ticker}/news`;
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2_000);
  } catch {
    return [];
  }

  const articles = await page.evaluate(
    ({ ticker, limit, base }) => {
      const out: { ticker: string; title: string; summary: string; url: string }[] = [];
      const seen = new Set<string>();
      const items = document.querySelectorAll('article, [data-test-id="post-list-item"]');
      items.forEach((node) => {
        if (out.length >= limit) return;
        const link = node.querySelector('a[href*="/news/"], a[href*="/article/"]') as
          | HTMLAnchorElement
          | null;
        if (!link) return;
        const href = link.getAttribute('href') ?? '';
        if (seen.has(href)) return;
        seen.add(href);
        const title = (link.textContent ?? '').trim();
        if (!title) return;
        const summaryNode = node.querySelector('p, [data-test-id="post-list-summary"]');
        const summary = (summaryNode?.textContent ?? '').trim();
        out.push({
          ticker,
          title,
          summary,
          url: href.startsWith('http') ? href : base + href,
        });
      });
      return out;
    },
    { ticker, limit, base: SA_BASE },
  );

  return articles;
}
