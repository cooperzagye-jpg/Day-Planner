// ================================================
// App Router — Main Page  (version finale)
// Orchestre l'application Day Planner complète
// ================================================

'use client';

import { useState, useCallback } from 'react';
import { Task, TaskFormData } from '@/lib/types';
import { usePlanner } from '@/lib/usePlanner';
import { computeStats, sortTasksByTime } from '@/lib/utils';
import { exportToPDF } from '@/lib/exportPDF';
import { Header } from '@/components/Header';
import { StatsBar } from '@/components/StatsBar';
import { Timeline } from '@/components/Timeline';
import { TaskModal } from '@/components/TaskModal';
import { DeleteConfirmModal } from '@/components/DeleteConfirmModal';
import { ToastContainer, useToast } from '@/components/Toast';

export default function DayPlannerPage() {
  const { state, actions } = usePlanner();
  const { toasts, addToast, dismissToast } = useToast();

  // ── Modal : création / édition
  const [modalOpen, setModalOpen]     = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultHour, setDefaultHour] = useState<number | undefined>(undefined);

  // ── Modal : suppression
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  // ── Export PDF
  const [isExporting, setIsExporting] = useState(false);

  // ── Computed
  const sortedTasks = sortTasksByTime(state.tasks);
  const stats       = computeStats(state.tasks);

  // ── Handlers tâches
  const handleAddTask = useCallback((hour?: number) => {
    setEditingTask(null);
    setDefaultHour(hour);
    setModalOpen(true);
  }, []);

  const handleEditTask = useCallback((task: Task) => {
    setEditingTask(task);
    setDefaultHour(undefined);
    setModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setEditingTask(null);
    setDefaultHour(undefined);
  }, []);

  const handleSaveTask = useCallback(
    (data: TaskFormData) => {
      if (editingTask) {
        actions.updateTask(editingTask.id, data);
        addToast('Tâche modifiée avec succès.', 'success');
      } else {
        actions.addTask(data);
        addToast('Tâche ajoutée à votre planning.', 'success');
      }
      handleCloseModal();
    },
    [editingTask, actions, handleCloseModal]
  );

  const handleRequestDelete = useCallback(
    (id: string) => {
      const task = state.tasks.find(t => t.id === id);
      if (task) setDeletingTask(task);
    },
    [state.tasks]
  );

  const handleConfirmDelete = useCallback(() => {
    if (!deletingTask) return;
    actions.deleteTask(deletingTask.id);
    addToast(`"${deletingTask.title}" supprimée.`, 'info');
    setDeletingTask(null);
  }, [deletingTask, actions]);

  // ── Export PDF
  const handleExportPDF = useCallback(async () => {
    if (state.tasks.length === 0) {
      addToast('Aucune tâche à exporter pour cette journée.', 'error');
      return;
    }
    setIsExporting(true);
    try {
      await exportToPDF(state.tasks, state.date);
      addToast('PDF téléchargé avec succès !', 'success');
    } catch (err) {
      console.error('PDF export failed:', err);
      addToast("Erreur lors de l'export PDF. Réessayez.", 'error');
    } finally {
      setIsExporting(false);
    }
  }, [state.tasks, state.date]);

  // ── Render
  return (
    <>
      <Header
        date={state.date}
        taskCount={state.tasks.length}
        onDateChange={actions.setDate}
        onAddTask={() => handleAddTask()}
        onExportPDF={handleExportPDF}
        isExporting={isExporting}
      />

      <main style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1.5rem', paddingBottom: '5rem' }}>
        {state.tasks.length > 0 && <StatsBar stats={stats} />}
        <Timeline
          tasks={sortedTasks}
          onAddTask={handleAddTask}
          onEditTask={handleEditTask}
          onDeleteTask={handleRequestDelete}
        />

        <footer
          style={{
            marginTop: '3rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--color-border)',
            textAlign: 'center',
            color: 'var(--color-ink-muted)',
            fontSize: '0.9rem',
          }}
        >
          Armistice ANAGONOU
        </footer>
      </main>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          defaultHour={defaultHour}
          onSave={handleSaveTask}
          onClose={handleCloseModal}
        />
      )}

      {deletingTask && (
        <DeleteConfirmModal
          taskTitle={deletingTask.title}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingTask(null)}
        />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
