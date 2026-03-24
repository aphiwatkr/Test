import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { performanceData } from '../data/mockData';

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 0 }).format(value);

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1e2235',
      border: '1px solid #2d3748',
      borderRadius: '10px',
      padding: '12px 16px',
    }}>
      <p style={{ color: '#94a3b8', fontSize: '12px', marginBottom: '8px' }}>{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color, fontSize: '13px', fontWeight: 600 }}>
          {entry.name}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export function PerformanceChart() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a1d2e 0%, #1e2235 100%)',
      border: '1px solid #2d3748',
      borderRadius: '16px',
      padding: '24px',
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#f1f5f9' }}>Portfolio Performance</h2>
        <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Last 12 months vs S&P 500</p>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={performanceData} margin={{ top: 5, right: 5, bottom: 5, left: 10 }}>
          <defs>
            <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="benchmarkGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatCurrency} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => <span style={{ color: '#94a3b8', fontSize: '12px' }}>{value}</span>}
          />
          <Area
            type="monotone"
            dataKey="value"
            name="Portfolio"
            stroke="#6366f1"
            strokeWidth={2.5}
            fill="url(#portfolioGrad)"
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="benchmark"
            name="S&P 500"
            stroke="#22d3ee"
            strokeWidth={2}
            fill="url(#benchmarkGrad)"
            dot={false}
            strokeDasharray="5 3"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
