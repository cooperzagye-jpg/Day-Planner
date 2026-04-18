// ================================================
// Component: TaskModal
// Create / Edit task form in a modal dialog
// ================================================

'use client';

import { useState, useEffect } from 'react';
import { X, Clock, AlignLeft, Tag, Zap } from 'lucide-react';
import { Task, TaskFormData, Priority } from '@/lib/types';
import { PRIORITY_CONFIG } from '@/lib/constants';
import { getCurrentTime } from '@/lib/utils';

interface TaskModalProps {
  /** Existing task to edit, or null/undefined to create new */
  task?: Task | null;
  /** Pre-fill start hour when clicking an empty slot */
  defaultHour?: number;
  onSave: (data: TaskFormData) => void;
  onClose: () => void;
}

const DEFAULT_FORM: TaskFormData = {
  title: '',
  description: '',
  startTime: '09:00',
  endTime: '10:00',
  priority: 'medium',
};

export function TaskModal({ task, defaultHour, onSave, onClose }: TaskModalProps) {
  const [form, setForm] = useState<TaskFormData>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof TaskFormData, string>>>({});

  // Populate form when editing an existing task
  useEffect(() => {
    if (task) {
      setForm({
        title: task.title,
        description: task.description,
        startTime: task.startTime,
        endTime: task.endTime,
        priority: task.priority,
      });
    } else if (defaultHour !== undefined) {
      const h = String(defaultHour).padStart(2, '0');
      const h1 = String(defaultHour + 1).padStart(2, '0');
      setForm(f => ({
        ...f,
        startTime: `${h}:00`,
        endTime: `${h1}:00`,
      }));
    } else {
      // Default: start from current time (rounded to next half-hour)
      const now = new Date();
      const minutes = now.getMinutes() >= 30 ? 0 : 30;
      const hour = now.getMinutes() >= 30 ? now.getHours() + 1 : now.getHours();
      const start = `${String(hour).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
      const end = `${String(hour + 1).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
      setForm(f => ({ ...f, startTime: start, endTime: end }));
    }
  }, [task, defaultHour]);

  // ── Field update helper ────────────────────────
  const set = <K extends keyof TaskFormData>(key: K, value: TaskFormData[K]) => {
    setForm(f => ({ ...f, [key]: value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  // ── Validation ─────────────────────────────────
  const validate = (): boolean => {
    const e: Partial<Record<keyof TaskFormData, string>> = {};
    if (!form.title.trim()) e.title = 'Le titre est requis.';
    if (!form.startTime) e.startTime = 'Heure de début requise.';
    if (!form.endTime) e.endTime = 'Heure de fin requise.';
    if (form.startTime >= form.endTime)
      e.endTime = 'La fin doit être après le début.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Submit ─────────────────────────────────────
  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
  };

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [form]);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        {/* ── Modal Header ── */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
              fontWeight: 600,
              color: 'var(--color-ink)',
              margin: 0,
            }}
          >
            {task ? 'Modifier la tâche' : 'Nouvelle tâche'}
          </h2>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '0.5rem' }}>
            <X size={18} />
          </button>
        </div>

        {/* ── Form Body ── */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Title */}
          <div>
            <label className="form-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <Tag size={11} /> Titre *
              </span>
            </label>
            <input
              className={`form-input ${errors.title ? 'error' : ''}`}
              type="text"
              placeholder="Ex: Réunion équipe, Déjeuner client…"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              autoFocus
              style={errors.title ? { borderColor: 'var(--priority-high)' } : {}}
            />
            {errors.title && (
              <p style={{ fontSize: '0.75rem', color: 'var(--priority-high)', marginTop: '0.25rem' }}>
                {errors.title}
              </p>
            )}
          </div>

          {/* Time range */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label className="form-label">
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <Clock size={11} /> Début *
                </span>
              </label>
              <input
                className="form-input"
                type="time"
                value={form.startTime}
                onChange={e => set('startTime', e.target.value)}
                style={errors.startTime ? { borderColor: 'var(--priority-high)' } : {}}
              />
            </div>
            <div>
              <label className="form-label">
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <Clock size={11} /> Fin *
                </span>
              </label>
              <input
                className="form-input"
                type="time"
                value={form.endTime}
                onChange={e => set('endTime', e.target.value)}
                style={errors.endTime ? { borderColor: 'var(--priority-high)' } : {}}
              />
              {errors.endTime && (
                <p style={{ fontSize: '0.75rem', color: 'var(--priority-high)', marginTop: '0.25rem' }}>
                  {errors.endTime}
                </p>
              )}
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="form-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <Zap size={11} /> Priorité
              </span>
            </label>
            <div style={{ display: 'flex', gap: '0.625rem' }}>
              {(['low', 'medium', 'high'] as Priority[]).map(p => {
                const cfg = PRIORITY_CONFIG[p];
                const selected = form.priority === p;
                return (
                  <button
                    key={p}
                    onClick={() => set('priority', p)}
                    style={{
                      flex: 1,
                      padding: '0.5rem 0',
                      borderRadius: 'var(--radius-sm)',
                      border: selected
                        ? `2px solid ${cfg.color}`
                        : '2px solid var(--color-border)',
                      background: selected ? cfg.bg : 'transparent',
                      color: selected ? cfg.text : 'var(--color-ink-muted)',
                      fontSize: '0.8125rem',
                      fontWeight: selected ? 600 : 400,
                      cursor: 'pointer',
                      transition: 'all var(--transition)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: cfg.color,
                        flexShrink: 0,
                      }}
                    />
                    {cfg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="form-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <AlignLeft size={11} /> Description
              </span>
            </label>
            <textarea
              className="form-input"
              placeholder="Notes, contexte, liens utiles…"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              rows={3}
              style={{ resize: 'vertical', minHeight: 80 }}
            />
          </div>
        </div>

        {/* ── Footer ── */}
        <div
          style={{
            padding: '1rem 1.5rem',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '0.75rem',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-ink-faint)',
              marginRight: 'auto',
            }}
          >
            ⌘ + Entrée pour sauvegarder
          </span>
          <button
            className="btn-ghost"
            onClick={onClose}
            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
          >
            Annuler
          </button>
          <button className="btn-primary" onClick={handleSubmit}>
            {task ? 'Sauvegarder' : 'Créer la tâche'}
          </button>
        </div>
      </div>
    </div>
  );
}
