// ================================================
// Component: DeleteConfirmModal
// Lightweight inline confirmation — replaces window.confirm()
// ================================================

'use client';

import { Trash2, X } from 'lucide-react';

interface DeleteConfirmModalProps {
  taskTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmModal({
  taskTitle,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div
        className="modal-box"
        style={{ maxWidth: 400, padding: '2rem', textAlign: 'center' }}
      >
        {/* Icon */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: 'var(--priority-high-bg, #fff1f2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
          }}
        >
          <Trash2 size={22} color="var(--priority-high)" />
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.2rem',
            fontWeight: 600,
            color: 'var(--color-ink)',
            marginBottom: '0.5rem',
          }}
        >
          Supprimer la tâche ?
        </h2>
        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--color-ink-muted)',
            marginBottom: '1.75rem',
            lineHeight: 1.5,
          }}
        >
          <strong style={{ color: 'var(--color-ink)' }}>&ldquo;{taskTitle}&rdquo;</strong>{' '}
          sera définitivement supprimée. Cette action est irréversible.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
          <button
            className="btn-ghost"
            onClick={onCancel}
            style={{
              padding: '0.625rem 1.25rem',
              fontSize: '0.875rem',
              border: '1px solid var(--color-border)',
            }}
          >
            <X size={14} style={{ marginRight: 4 }} />
            Annuler
          </button>
          <button
            onClick={onConfirm}
            style={{
              background: 'var(--priority-high)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              padding: '0.625rem 1.25rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'opacity var(--transition)',
            }}
            onMouseOver={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseOut={e => (e.currentTarget.style.opacity = '1')}
          >
            <Trash2 size={14} />
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
