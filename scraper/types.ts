export interface Article {
  ticker: string;
  title: string;
  summary: string;
  url: string;
}

export interface TickerSignal {
  ticker: string;
  articleCount: number;
  sentimentScore: number;
  articles: Article[];
}

export interface Recommendation {
  ticker: string;
  call: 'buy' | 'hold' | 'avoid';
  rationale: string;
  sentimentScore: number;
  articleCount: number;
}
