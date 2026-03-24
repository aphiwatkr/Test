import { TrendingUp, DollarSign, BarChart2, PieChart } from 'lucide-react';
import { SummaryCard } from './components/SummaryCard';
import { PerformanceChart } from './components/PerformanceChart';
import { AllocationChart } from './components/AllocationChart';
import { HoldingsTable } from './components/HoldingsTable';
import { RecentTransactions } from './components/RecentTransactions';
import { holdings } from './data/mockData';

const totalValue = holdings.reduce((acc, h) => acc + h.shares * h.currentPrice, 0);
const totalCost = holdings.reduce((acc, h) => acc + h.shares * h.avgCost, 0);
const totalGain = totalValue - totalCost;
const totalGainPct = ((totalGain / totalCost) * 100).toFixed(2);
const dayChange = 1847.32;
const dayChangePct = ((dayChange / totalValue) * 100).toFixed(2);

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(n);

const fmtCompact = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 2 }).format(n);

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#0f1117' }}>
      {/* Header */}
      <header style={{
        background: 'rgba(26,29,46,0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #1e293b',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <TrendingUp size={18} color="#fff" />
            </div>
            <span style={{ fontSize: '18px', fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em' }}>
              InvestIQ
            </span>
          </div>
          <nav style={{ display: 'flex', gap: '4px' }}>
            {['Dashboard', 'Portfolio', 'Markets', 'Reports'].map((item, i) => (
              <button key={item} style={{
                background: i === 0 ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: i === 0 ? '#6366f1' : '#64748b',
                border: 'none',
                borderRadius: '8px',
                padding: '6px 14px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
              }}>
                {item}
              </button>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#10b981',
              boxShadow: '0 0 8px rgba(16,185,129,0.6)',
            }} />
            <span style={{ fontSize: '12px', color: '#64748b' }}>Live</span>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '13px',
              fontWeight: 700,
              color: '#fff',
            }}>
              JD
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 24px' }}>
        {/* Page Title */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em' }}>
            Investment Dashboard
          </h1>
          <p style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
            Welcome back, John. Here's your portfolio overview for March 24, 2026.
          </p>
        </div>

        {/* Summary Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '24px',
        }}>
          <SummaryCard
            title="Total Portfolio"
            value={fmtCompact(totalValue)}
            change={fmtCompact(totalGain)}
            changePercent={`${totalGainPct}%`}
            positive={totalGain >= 0}
            icon={<DollarSign size={20} />}
            subtitle={fmt(totalValue)}
          />
          <SummaryCard
            title="Today's Change"
            value={`+${fmt(dayChange)}`}
            change={fmt(dayChange)}
            changePercent={`${dayChangePct}%`}
            positive={true}
            icon={<TrendingUp size={20} />}
          />
          <SummaryCard
            title="Total Gain / Loss"
            value={fmtCompact(totalGain)}
            change={fmtCompact(totalGain)}
            changePercent={`${totalGainPct}%`}
            positive={totalGain >= 0}
            icon={<BarChart2 size={20} />}
          />
          <SummaryCard
            title="Positions"
            value={String(holdings.length)}
            change="across"
            changePercent="5 sectors"
            positive={true}
            icon={<PieChart size={20} />}
            subtitle="Active holdings"
          />
        </div>

        {/* Charts Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '16px',
          marginBottom: '24px',
        }}>
          <PerformanceChart />
          <AllocationChart />
        </div>

        {/* Bottom Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '3fr 2fr',
          gap: '16px',
        }}>
          <HoldingsTable />
          <RecentTransactions />
        </div>
      </main>
    </div>
  );
}
