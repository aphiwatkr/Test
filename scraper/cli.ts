import Anthropic from '@anthropic-ai/sdk';
import { scrapeTrendingTickers } from './scrape.js';
import { analyzeTicker, buildSignals } from './analyze.js';
import type { Recommendation } from './types.js';

interface Args {
  topN: number;
  articlesPerTicker: number;
}

function parseArgs(argv: string[]): Args {
  const out: Args = { topN: 5, articlesPerTicker: 5 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--top') out.topN = Number(argv[++i]);
    else if (a === '--articles') out.articlesPerTicker = Number(argv[++i]);
    else if (a === '--help' || a === '-h') {
      process.stdout.write(
        'Usage: tsx scraper/cli.ts [--top N] [--articles N]\n' +
          '  --top         Number of trending tickers to analyze (default 5)\n' +
          '  --articles    Articles to scrape per ticker (default 5)\n' +
          '\nRequires ANTHROPIC_API_KEY in env. Run `npx playwright install chromium` once.\n',
      );
      process.exit(0);
    }
  }
  return out;
}

function emoji(call: Recommendation['call']): string {
  return call === 'buy' ? '+' : call === 'avoid' ? '-' : '=';
}

function renderReport(recs: Recommendation[]): string {
  const lines: string[] = [];
  lines.push('# Investment View — Seeking Alpha trending');
  lines.push('');
  lines.push(`_Generated ${new Date().toISOString()}. Research summary, not financial advice._`);
  lines.push('');
  lines.push('| Ticker | Call | Sentiment | Articles |');
  lines.push('|--------|------|-----------|----------|');
  for (const r of recs) {
    lines.push(
      `| ${r.ticker} | ${emoji(r.call)} ${r.call.toUpperCase()} | ${r.sentimentScore.toFixed(2)} | ${r.articleCount} |`,
    );
  }
  lines.push('');
  for (const r of recs) {
    lines.push(`## ${r.ticker} — ${r.call.toUpperCase()}`);
    lines.push(`Sentiment ${r.sentimentScore.toFixed(2)} across ${r.articleCount} articles.`);
    lines.push('');
    lines.push(r.rationale);
    lines.push('');
  }
  return lines.join('\n');
}

async function main(): Promise<void> {
  if (!process.env.ANTHROPIC_API_KEY) {
    process.stderr.write('error: ANTHROPIC_API_KEY is not set\n');
    process.exit(1);
  }

  const args = parseArgs(process.argv.slice(2));
  const client = new Anthropic();

  const byTicker = await scrapeTrendingTickers(args.topN, args.articlesPerTicker);
  const signals = buildSignals(byTicker);

  process.stderr.write(`\nAnalyzing ${signals.length} tickers with Claude...\n`);
  const recs: Recommendation[] = [];
  for (const s of signals) {
    process.stderr.write(`  ${s.ticker}...\n`);
    recs.push(await analyzeTicker(client, s));
  }

  const buyOrder: Record<Recommendation['call'], number> = { buy: 0, hold: 1, avoid: 2 };
  recs.sort((a, b) => {
    const c = buyOrder[a.call] - buyOrder[b.call];
    return c !== 0 ? c : b.sentimentScore - a.sentimentScore;
  });

  process.stdout.write(renderReport(recs) + '\n');
}

main().catch((err) => {
  process.stderr.write(`fatal: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
