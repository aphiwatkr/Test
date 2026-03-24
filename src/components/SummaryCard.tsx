import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
  change: string;
  changePercent: string;
  positive: boolean;
  icon: React.ReactNode;
  subtitle?: string;
}

export function SummaryCard({ title, value, change, changePercent, positive, icon, subtitle }: SummaryCardProps) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a1d2e 0%, #1e2235 100%)',
      border: '1px solid #2d3748',
      borderRadius: '16px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      transition: 'border-color 0.2s',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          {title}
        </span>
        <div style={{
          background: positive ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.15)',
          borderRadius: '8px',
          padding: '8px',
          color: positive ? '#10b981' : '#f43f5e',
        }}>
          {icon}
        </div>
      </div>
      <div>
        <div style={{ fontSize: '28px', fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em' }}>
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{subtitle}</div>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{
          background: positive ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.15)',
          color: positive ? '#10b981' : '#f43f5e',
          fontSize: '12px',
          fontWeight: 600,
          padding: '2px 8px',
          borderRadius: '20px',
        }}>
          {positive ? '+' : ''}{changePercent}
        </span>
        <span style={{ fontSize: '12px', color: '#64748b' }}>{change} all time</span>
      </div>
    </div>
  );
}
