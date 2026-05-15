import Anthropic from '@anthropic-ai/sdk';
import type { Article, Recommendation, TickerSignal } from './types.js';

const POSITIVE = [
  'beat', 'beats', 'surge', 'surged', 'jump', 'jumped', 'rally', 'rallied',
  'upgrade', 'upgraded', 'outperform', 'bullish', 'strong', 'growth', 'profit',
  'gain', 'gains', 'record', 'high', 'raises', 'raised', 'top', 'tops',
  'positive', 'optimistic', 'breakthrough', 'soars', 'soared', 'climb',
];

const NEGATIVE = [
  'miss', 'missed', 'misses', 'plunge', 'plunged', 'fall', 'fell', 'falls',
  'downgrade', 'downgraded', 'underperform', 'bearish', 'weak', 'loss', 'losses',
  'decline', 'declined', 'low', 'cuts', 'cut', 'warning', 'warns', 'risk',
  'concern', 'concerns', 'lawsuit', 'probe', 'investigation', 'fraud', 'scandal',
  'tumble', 'tumbled', 'drop', 'dropped', 'slump', 'slumped',
];

function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[a-z]+/g) ?? [];
}

export function scoreArticles(articles: Article[]): number {
  if (articles.length === 0) return 0;
  let pos = 0;
  let neg = 0;
  for (const a of articles) {
    const tokens = tokenize(`${a.title} ${a.summary}`);
    for (const t of tokens) {
      if (POSITIVE.includes(t)) pos++;
      else if (NEGATIVE.includes(t)) neg++;
    }
  }
  const total = pos + neg;
  if (total === 0) return 0;
  return (pos - neg) / total;
}

export function buildSignals(byTicker: Map<string, Article[]>): TickerSignal[] {
  const signals: TickerSignal[] = [];
  for (const [ticker, articles] of byTicker) {
    signals.push({
      ticker,
      articleCount: articles.length,
      sentimentScore: scoreArticles(articles),
      articles,
    });
  }
  return signals.sort((a, b) => b.sentimentScore - a.sentimentScore);
}

const SYSTEM_PROMPT = `You are an investment-research summarizer. For each ticker you receive, you will be given:
- A lexicon-based sentiment score in [-1, +1]
- The titles and summaries of recent news articles

Output a single buy/hold/avoid call and a one-paragraph rationale (3-5 sentences) grounded ONLY in the supplied article content. Do not invent facts. If the evidence is thin, say so and lean toward "hold". This is a research summary, not financial advice.

Respond as JSON: {"call": "buy"|"hold"|"avoid", "rationale": "..."}`;

export async function analyzeTicker(
  client: Anthropic,
  signal: TickerSignal,
): Promise<Recommendation> {
  const articleText = signal.articles
    .map((a, i) => `[${i + 1}] ${a.title}\n${a.summary}`)
    .join('\n\n');

  const userPrompt = `Ticker: ${signal.ticker}
Sentiment score (lexicon-based): ${signal.sentimentScore.toFixed(2)}
Article count: ${signal.articleCount}

Recent articles:
${articleText || '(no articles found)'}`;

  const response = await client.messages.create({
    model: 'claude-opus-4-7',
    max_tokens: 1024,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'medium' },
    system: [
      {
        type: 'text',
        text: SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages: [{ role: 'user', content: userPrompt }],
  });

  const textBlock = response.content.find((b) => b.type === 'text');
  const raw = textBlock && textBlock.type === 'text' ? textBlock.text : '';
  const parsed = parseCall(raw);

  return {
    ticker: signal.ticker,
    call: parsed.call,
    rationale: parsed.rationale,
    sentimentScore: signal.sentimentScore,
    articleCount: signal.articleCount,
  };
}

function parseCall(raw: string): { call: 'buy' | 'hold' | 'avoid'; rationale: string } {
  const match = raw.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const obj = JSON.parse(match[0]);
      const call = String(obj.call ?? '').toLowerCase();
      if (call === 'buy' || call === 'hold' || call === 'avoid') {
        return { call, rationale: String(obj.rationale ?? '').trim() };
      }
    } catch {
      // fall through
    }
  }
  return { call: 'hold', rationale: raw.trim() || 'Could not parse model response.' };
}
