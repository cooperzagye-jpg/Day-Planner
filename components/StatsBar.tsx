// ================================================
// Component: StatsBar
// Summary strip showing task count, time, priorities
// ================================================

'use client';

import { Clock, CheckSquare, AlertTriangle, Minus, ArrowUp } from 'lucide-react';
import { DayStats } from '@/lib/types';
import { formatDuration } from '@/lib/utils';

interface StatsBarProps {
  stats: DayStats;
}

export function StatsBar({ stats }: StatsBarProps) {
  const items = [
    {
      icon: <CheckSquare size={14} />,
      label: 'Tâches',
      value: stats.total,
      suffix: '',
      color: 'var(--color-ink)',
    },
    {
      icon: <Clock size={14} />,
      label: 'Planifiées',
      value: formatDuration(stats.totalMinutes),
      suffix: '',
      color: 'var(--color-ink)',
    },
    {
      icon: <AlertTriangle size={14} />,
      label: 'Élevée',
      value: stats.byPriority.high,
      suffix: '',
      color: 'var(--priority-high)',
    },
    {
      icon: <ArrowUp size={14} />,
      label: 'Moyenne',
      value: stats.byPriority.medium,
      suffix: '',
      color: 'var(--priority-medium)',
    },
    {
      icon: <Minus size={14} />,
      label: 'Faible',
      value: stats.byPriority.low,
      suffix: '',
      color: 'var(--priority-low)',
    },
  ];

  return (
    <div
      style={{
        background: 'var(--color-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
      }}
    >
      {/* Stats items */}
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span style={{ color: item.color, opacity: 0.8 }}>{item.icon}</span>
          <div>
            <div
              style={{
                fontSize: '1.125rem',
                fontWeight: 600,
                color: item.color,
                lineHeight: 1,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {item.value}{item.suffix}
            </div>
            <div
              style={{
                fontSize: '0.6875rem',
                color: 'var(--color-ink-faint)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginTop: 2,
              }}
            >
              {item.label}
            </div>
          </div>
        </div>
      ))}

      {/* Spacer + progress */}
      <div style={{ flex: 1, minWidth: 120 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 4,
          }}
        >
          <span
            style={{
              fontSize: '0.6875rem',
              color: 'var(--color-ink-faint)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Journée remplie
          </span>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--color-accent)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {stats.completionPercentage}%
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${stats.completionPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
