// ================================================
// Component: Header
// Top bar with branding, date picker, and actions
// ================================================

'use client';

import { ChevronLeft, ChevronRight, Download, Plus, Calendar } from 'lucide-react';
import { formatDateDisplay, toDateKey, getTodayKey } from '@/lib/utils';

interface HeaderProps {
  date: string;
  taskCount: number;
  onDateChange: (date: string) => void;
  onAddTask: () => void;
  onExportPDF: () => void;
  isExporting: boolean;
}

export function Header({
  date,
  taskCount,
  onDateChange,
  onAddTask,
  onExportPDF,
  isExporting,
}: HeaderProps) {
  const isToday = date === getTodayKey();

  /** Navigate by ±1 day */
  const shiftDay = (delta: number) => {
    const d = new Date(date + 'T12:00:00');
    d.setDate(d.getDate() + delta);
    onDateChange(toDateKey(d));
  };

  return (
    <header
      className="sticky top-0 z-40 no-print"
      style={{
        background: 'rgba(250, 248, 245, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div
        style={{
          maxWidth: 960,
          margin: '0 auto',
          padding: '0 1.5rem',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        {/* ── Branding ── */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', flexShrink: 0 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.3rem',
              fontWeight: 600,
              color: 'var(--color-ink)',
              letterSpacing: '-0.03em',
            }}
          >
            Day Planner
          </span>
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-accent)',
              fontWeight: 500,
              letterSpacing: '0.05em',
            }}
          >
            {taskCount} tâche{taskCount !== 1 ? 's' : ''}
          </span>
        </div>

        {/* ── Spacer ── */}
        <div style={{ flex: 1 }} />

        {/* ── Date Navigation ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
            background: 'var(--color-card)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: '0.25rem',
          }}
        >
          <button
            className="btn-ghost"
            onClick={() => shiftDay(-1)}
            title="Jour précédent"
            style={{ borderRadius: 6 }}
          >
            <ChevronLeft size={15} />
          </button>

          {/* Date input */}
          <div style={{ position: 'relative' }}>
            <input
              type="date"
              value={date}
              onChange={e => onDateChange(e.target.value)}
              style={{
                position: 'absolute',
                inset: 0,
                opacity: 0,
                cursor: 'pointer',
                width: '100%',
              }}
            />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.25rem 0.75rem',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: isToday ? 'var(--color-accent)' : 'var(--color-ink)',
                pointerEvents: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              <Calendar size={13} />
              {isToday
                ? "Aujourd'hui"
                : new Date(date + 'T12:00:00').toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'short',
                  })}
            </div>
          </div>

          <button
            className="btn-ghost"
            onClick={() => shiftDay(1)}
            title="Jour suivant"
            style={{ borderRadius: 6 }}
          >
            <ChevronRight size={15} />
          </button>
        </div>

        {/* Today shortcut */}
        {!isToday && (
          <button
            className="btn-ghost"
            onClick={() => onDateChange(getTodayKey())}
            style={{ fontSize: '0.8125rem', padding: '0.375rem 0.75rem' }}
          >
            Aujourd&apos;hui
          </button>
        )}

        {/* ── Actions ── */}
        <button className="btn-accent" onClick={onExportPDF} disabled={isExporting}>
          <Download size={14} />
          {isExporting ? 'Export…' : 'Export PDF'}
        </button>

        <button className="btn-primary" onClick={onAddTask}>
          <Plus size={16} />
          Nouvelle tâche
        </button>
      </div>

      {/* Sub-header: full date display */}
      <div
        style={{
          maxWidth: 960,
          margin: '0 auto',
          padding: '0 1.5rem',
          paddingBottom: '0.625rem',
        }}
      >
        <p
          style={{
            fontSize: '0.75rem',
            color: 'var(--color-ink-faint)',
            letterSpacing: '0.03em',
            textTransform: 'capitalize',
          }}
        >
          {formatDateDisplay(date)}
        </p>
      </div>
    </header>
  );
}
