import { transactions } from '../data/mockData';

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

const typeConfig = {
  BUY: { color: '#10b981', bg: 'rgba(16,185,129,0.15)', label: 'Buy' },
  SELL: { color: '#f43f5e', bg: 'rgba(244,63,94,0.15)', label: 'Sell' },
  DIVIDEND: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', label: 'Div' },
};

export function RecentTransactions() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a1d2e 0%, #1e2235 100%)',
      border: '1px solid #2d3748',
      borderRadius: '16px',
      padding: '24px',
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#f1f5f9' }}>Recent Transactions</h2>
        <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Last 30 days</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {transactions.map((tx) => {
          const cfg = typeConfig[tx.type];
          const date = new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          return (
            <div key={tx.id} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid #1e293b',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{
                  background: cfg.bg,
                  color: cfg.color,
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: '6px',
                  minWidth: '36px',
                  textAlign: 'center',
                }}>
                  {cfg.label}
                </span>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#f1f5f9' }}>
                    {tx.symbol}
                    {tx.shares > 0 && <span style={{ color: '#64748b', fontWeight: 400 }}> &middot; {tx.shares} shares</span>}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{tx.name}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: tx.type === 'SELL' ? '#f43f5e' : '#10b981' }}>
                  {tx.type === 'SELL' ? '-' : '+'}{fmt(tx.total)}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>{date}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
