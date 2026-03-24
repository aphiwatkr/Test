import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { allocationData } from '../data/mockData';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; payload: { color: string } }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1e2235',
      border: '1px solid #2d3748',
      borderRadius: '10px',
      padding: '10px 14px',
    }}>
      <p style={{ color: payload[0].payload.color, fontSize: '13px', fontWeight: 600 }}>
        {payload[0].name}: {payload[0].value}%
      </p>
    </div>
  );
}

export function AllocationChart() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a1d2e 0%, #1e2235 100%)',
      border: '1px solid #2d3748',
      borderRadius: '16px',
      padding: '24px',
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#f1f5f9' }}>Asset Allocation</h2>
        <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>By sector</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <ResponsiveContainer width={180} height={180}>
          <PieChart>
            <Pie
              data={allocationData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              dataKey="value"
              strokeWidth={0}
            >
              {allocationData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {allocationData.map((item) => (
            <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: '#94a3b8' }}>{item.name}</span>
              </div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#f1f5f9' }}>{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
