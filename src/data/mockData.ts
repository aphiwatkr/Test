export interface Holding {
  id: string;
  symbol: string;
  name: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  sector: string;
  logo: string;
}

export interface Transaction {
  id: string;
  date: string;
  type: 'BUY' | 'SELL' | 'DIVIDEND';
  symbol: string;
  name: string;
  shares: number;
  price: number;
  total: number;
}

export interface PerformancePoint {
  date: string;
  value: number;
  benchmark: number;
}

export const holdings: Holding[] = [
  { id: '1', symbol: 'AAPL', name: 'Apple Inc.', shares: 50, avgCost: 145.20, currentPrice: 189.30, sector: 'Technology', logo: 'A' },
  { id: '2', symbol: 'MSFT', name: 'Microsoft Corp.', shares: 30, avgCost: 280.50, currentPrice: 415.60, sector: 'Technology', logo: 'M' },
  { id: '3', symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 15, avgCost: 125.00, currentPrice: 172.40, sector: 'Technology', logo: 'G' },
  { id: '4', symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 20, avgCost: 168.00, currentPrice: 195.80, sector: 'Consumer Disc.', logo: 'A' },
  { id: '5', symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 25, avgCost: 420.00, currentPrice: 875.40, sector: 'Technology', logo: 'N' },
  { id: '6', symbol: 'JPM', name: 'JPMorgan Chase', shares: 40, avgCost: 148.00, currentPrice: 197.50, sector: 'Financials', logo: 'J' },
  { id: '7', symbol: 'JNJ', name: 'Johnson & Johnson', shares: 35, avgCost: 165.00, currentPrice: 158.20, sector: 'Healthcare', logo: 'J' },
  { id: '8', symbol: 'VZ', name: 'Verizon Comm.', shares: 80, avgCost: 42.00, currentPrice: 38.90, sector: 'Telecom', logo: 'V' },
];

export const transactions: Transaction[] = [
  { id: '1', date: '2026-03-20', type: 'BUY', symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 5, price: 875.40, total: 4377.00 },
  { id: '2', date: '2026-03-18', type: 'DIVIDEND', symbol: 'JPM', name: 'JPMorgan Chase', shares: 0, price: 0, total: 196.00 },
  { id: '3', date: '2026-03-15', type: 'SELL', symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 5, price: 172.40, total: 862.00 },
  { id: '4', date: '2026-03-10', type: 'BUY', symbol: 'MSFT', name: 'Microsoft Corp.', shares: 10, price: 415.60, total: 4156.00 },
  { id: '5', date: '2026-03-05', type: 'BUY', symbol: 'AAPL', name: 'Apple Inc.', shares: 15, price: 189.30, total: 2839.50 },
  { id: '6', date: '2026-02-28', type: 'DIVIDEND', symbol: 'JNJ', name: 'Johnson & Johnson', shares: 0, price: 0, total: 122.50 },
  { id: '7', date: '2026-02-20', type: 'SELL', symbol: 'VZ', name: 'Verizon Comm.', shares: 20, price: 38.90, total: 778.00 },
];

export const performanceData: PerformancePoint[] = [
  { date: 'Apr', value: 85000, benchmark: 83000 },
  { date: 'May', value: 87500, benchmark: 84500 },
  { date: 'Jun', value: 84000, benchmark: 83000 },
  { date: 'Jul', value: 91000, benchmark: 87000 },
  { date: 'Aug', value: 95000, benchmark: 89000 },
  { date: 'Sep', value: 92000, benchmark: 88000 },
  { date: 'Oct', value: 98000, benchmark: 91000 },
  { date: 'Nov', value: 103000, benchmark: 94000 },
  { date: 'Dec', value: 108000, benchmark: 96000 },
  { date: 'Jan', value: 112000, benchmark: 98000 },
  { date: 'Feb', value: 118000, benchmark: 101000 },
  { date: 'Mar', value: 124850, benchmark: 104000 },
];

export const allocationData = [
  { name: 'Technology', value: 58.2, color: '#6366f1' },
  { name: 'Financials', value: 14.1, color: '#22d3ee' },
  { name: 'Consumer Disc.', value: 10.4, color: '#f59e0b' },
  { name: 'Healthcare', value: 9.7, color: '#10b981' },
  { name: 'Telecom', value: 7.6, color: '#f43f5e' },
];
