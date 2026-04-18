// ================================================
// Component: Timeline
// Hour-by-hour agenda view of the day
// ================================================

'use client';

import { Plus } from 'lucide-react';
import { Task } from '@/lib/types';
import { TIMELINE_HOURS } from '@/lib/constants';
import { getTasksForHour, sortTasksByTime, getCurrentTime } from '@/lib/utils';
import { TaskCard } from './TaskCard';

interface TimelineProps {
  tasks: Task[];
  onAddTask: (hour?: number) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

export function Timeline({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: TimelineProps) {
  const now = getCurrentTime();
  const currentHour = parseInt(now.split(':')[0], 10);

  // All tasks, sorted, for rendering
  const sortedTasks = sortTasksByTime(tasks);

  // ── Empty state ───────────────────────────────
  if (tasks.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          color: 'var(--color-ink-faint)',
        }}
      >
        <div
          style={{
            fontSize: '3rem',
            marginBottom: '1rem',
            opacity: 0.4,
          }}
        >
          📅
        </div>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem',
            color: 'var(--color-ink-soft)',
            marginBottom: '0.5rem',
          }}
        >
          Journée vide
        </p>
        <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>
          Commencez à planifier votre journée.
        </p>
        <button className="btn-primary" onClick={() => onAddTask()}>
          <Plus size={16} />
          Ajouter une tâche
        </button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Vertical timeline line */}
      <div className="timeline-line" />

      {/* Hour rows */}
      {TIMELINE_HOURS.map(hour => {
        const hourTasks = getTasksForHour(sortedTasks, hour);
        const isCurrentHour = hour === currentHour;
        const label = `${String(hour).padStart(2, '0')}:00`;

        return (
          <div
            key={hour}
            style={{
              display: 'grid',
              gridTemplateColumns: '56px 1fr',
              gap: '1rem',
              marginBottom: '0.375rem',
              minHeight: 44,
              alignItems: 'flex-start',
            }}
          >
            {/* ── Hour label ── */}
            <div
              style={{
                paddingTop: '0.5rem',
                textAlign: 'right',
                paddingRight: '0.75rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: isCurrentHour ? 600 : 400,
                  color: isCurrentHour
                    ? 'var(--color-accent)'
                    : 'var(--color-ink-faint)',
                  display: 'block',
                  transition: 'color var(--transition)',
                }}
              >
                {label}
              </span>
            </div>

            {/* ── Hour content ── */}
            <div style={{ paddingTop: '0.25rem', paddingBottom: '0.25rem' }}>
              {hourTasks.length > 0 ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  {hourTasks.map((task, idx) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={onEditTask}
                      onDelete={onDeleteTask}
                      animationDelay={idx * 50}
                    />
                  ))}
                </div>
              ) : (
                /* Empty hour slot — click to add */
                <button
                  className="empty-slot"
                  onClick={() => onAddTask(hour)}
                  style={{ width: '100%', textAlign: 'left', background: 'transparent' }}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                    }}
                  >
                    <Plus size={12} />
                    Ajouter une tâche à {label}
                  </span>
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
