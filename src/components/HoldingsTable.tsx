import { holdings } from '../data/mockData';

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

const fmtCompact = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }).format(n);

export function HoldingsTable() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a1d2e 0%, #1e2235 100%)',
      border: '1px solid #2d3748',
      borderRadius: '16px',
      padding: '24px',
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#f1f5f9' }}>Holdings</h2>
        <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{holdings.length} positions</p>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Asset', 'Shares', 'Avg Cost', 'Current', 'Market Value', 'Gain/Loss', 'Return'].map((h) => (
                <th key={h} style={{
                  textAlign: h === 'Asset' ? 'left' : 'right',
                  padding: '8px 12px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#64748b',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  borderBottom: '1px solid #1e293b',
                  whiteSpace: 'nowrap',
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {holdings.map((h, i) => {
              const marketValue = h.shares * h.currentPrice;
              const costBasis = h.shares * h.avgCost;
              const gainLoss = marketValue - costBasis;
              const returnPct = ((h.currentPrice - h.avgCost) / h.avgCost) * 100;
              const positive = gainLoss >= 0;
              return (
                <tr key={h.id} style={{
                  background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                  transition: 'background 0.15s',
                }}>
                  <td style={{ padding: '12px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#fff',
                        flexShrink: 0,
                      }}>
                        {h.logo}
                      </div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: '#f1f5f9' }}>{h.symbol}</div>
                        <div style={{ fontSize: '11px', color: '#64748b' }}>{h.sector}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right', fontSize: '13px', color: '#cbd5e1' }}>{h.shares}</td>
                  <td style={{ padding: '12px', textAlign: 'right', fontSize: '13px', color: '#cbd5e1' }}>{fmt(h.avgCost)}</td>
                  <td style={{ padding: '12px', textAlign: 'right', fontSize: '13px', color: '#f1f5f9', fontWeight: 500 }}>{fmt(h.currentPrice)}</td>
                  <td style={{ padding: '12px', textAlign: 'right', fontSize: '13px', color: '#f1f5f9', fontWeight: 600 }}>{fmtCompact(marketValue)}</td>
                  <td style={{ padding: '12px', textAlign: 'right', fontSize: '13px', color: positive ? '#10b981' : '#f43f5e', fontWeight: 500 }}>
                    {positive ? '+' : ''}{fmtCompact(gainLoss)}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    <span style={{
                      background: positive ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.15)',
                      color: positive ? '#10b981' : '#f43f5e',
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '3px 8px',
                      borderRadius: '20px',
                      whiteSpace: 'nowrap',
                    }}>
                      {positive ? '+' : ''}{returnPct.toFixed(1)}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
