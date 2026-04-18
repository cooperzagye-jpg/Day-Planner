// ================================================
// Component: TaskCard
// Displays a single task in the timeline
// ================================================

'use client';

import { Pencil, Trash2, Clock } from 'lucide-react';
import { Task } from '@/lib/types';
import { PRIORITY_CONFIG } from '@/lib/constants';
import {
  getDurationMinutes,
  formatDuration,
  isCurrentTask,
} from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  animationDelay?: number;
}

export function TaskCard({ task, onEdit, onDelete, animationDelay = 0 }: TaskCardProps) {
  const config = PRIORITY_CONFIG[task.priority];
  const duration = getDurationMinutes(task.startTime, task.endTime);
  const current = isCurrentTask(task);

  return (
    <div
      className={`task-card ${config.border} animate-slide-in`}
      style={{
        animationDelay: `${animationDelay}ms`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Current task indicator */}
      {current && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            background: 'var(--color-accent)',
            color: 'white',
            fontSize: '0.625rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            padding: '0.2rem 0.6rem',
            borderBottomLeftRadius: 'var(--radius-sm)',
            textTransform: 'uppercase',
          }}
        >
          En cours
        </div>
      )}

      <div style={{ padding: '0.875rem 1rem' }}>
        {/* Top row: title + actions */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Priority badge + title */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.25rem',
                flexWrap: 'wrap',
              }}
            >
              <span
                className={`badge-${task.priority}`}
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  padding: '0.15rem 0.5rem',
                  borderRadius: 99,
                  letterSpacing: '0.04em',
                  flexShrink: 0,
                }}
              >
                {config.label}
              </span>

              <h3
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  color: 'var(--color-ink)',
                  margin: 0,
                  lineHeight: 1.3,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {task.title}
              </h3>
            </div>

            {/* Description */}
            {task.description && (
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--color-ink-muted)',
                  margin: 0,
                  lineHeight: 1.5,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {task.description}
              </p>
            )}

            {/* Duration chip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                marginTop: '0.5rem',
                color: 'var(--color-ink-faint)',
                fontSize: '0.75rem',
              }}
            >
              <Clock size={11} />
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {task.startTime} → {task.endTime}
              </span>
              <span style={{ color: 'var(--color-border)' }}>·</span>
              <span>{formatDuration(duration)}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div
            style={{
              display: 'flex',
              gap: '0.25rem',
              flexShrink: 0,
              opacity: 0,
              transition: 'opacity var(--transition)',
            }}
            className="task-actions"
          >
            <button
              className="btn-ghost"
              onClick={() => onEdit(task)}
              title="Modifier"
              style={{ padding: '0.375rem' }}
            >
              <Pencil size={13} />
            </button>
            <button
              className="btn-ghost"
              onClick={() => onDelete(task.id)}
              title="Supprimer"
              style={{
                padding: '0.375rem',
                color: 'var(--priority-high)',
              }}
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Hover to show actions — inline style hack */}
      <style>{`
        .task-card:hover .task-actions { opacity: 1 !important; }
      `}</style>
    </div>
  );
}
