// ================================================
// Day Planner — Utility Functions
// ================================================

import { Task, DayPlannerState, DayStats, Priority } from './types';
import { STORAGE_KEY, DEMO_TASKS } from './constants';

// ── ID Generation ──────────────────────────────
/** Generate a simple unique ID */
export function generateId(): string {
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// ── Date Helpers ───────────────────────────────
/** Format a Date to an ISO date string (YYYY-MM-DD) */
export function toDateKey(date: Date): string {
  return date.toISOString().split('T')[0];
}

/** Format a date for display, e.g. "Mardi 15 avril 2025" */
export function formatDateDisplay(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00');
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Format today's date key */
export function getTodayKey(): string {
  return toDateKey(new Date());
}

// ── Time Helpers ───────────────────────────────
/** Convert "HH:MM" to total minutes since midnight */
export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

/** Calculate duration in minutes between two time strings */
export function getDurationMinutes(start: string, end: string): number {
  return Math.max(0, timeToMinutes(end) - timeToMinutes(start));
}

/** Format duration: e.g. 90 → "1h30" */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`;
}

/** Get current time as "HH:MM" */
export function getCurrentTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

/** Check if current time is within a task's window */
export function isCurrentTask(task: Task): boolean {
  const now = getCurrentTime();
  return now >= task.startTime && now < task.endTime;
}

// ── Sorting ────────────────────────────────────
/** Sort tasks chronologically by start time */
export function sortTasksByTime(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) =>
    timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
  );
}

/** Get tasks that fall within a given hour (HH) */
export function getTasksForHour(tasks: Task[], hour: number): Task[] {
  return tasks.filter(task => {
    const startHour = parseInt(task.startTime.split(':')[0], 10);
    return startHour === hour;
  });
}

// ── Statistics ─────────────────────────────────
/** Compute day statistics from task list */
export function computeStats(tasks: Task[]): DayStats {
  const byPriority: Record<Priority, number> = { low: 0, medium: 0, high: 0 };
  let totalMinutes = 0;

  tasks.forEach(task => {
    byPriority[task.priority]++;
    totalMinutes += getDurationMinutes(task.startTime, task.endTime);
  });

  return {
    total: tasks.length,
    byPriority,
    totalMinutes,
    // A simple heuristic: if there are tasks, show progress vs. a "full" 8h day
    completionPercentage: Math.min(100, Math.round((totalMinutes / 480) * 100)),
  };
}

// ── localStorage Persistence ───────────────────
/**
 * Load all planner data from localStorage.
 * Returns a map of { dateKey: DayPlannerState }.
 */
export function loadAllData(): Record<string, DayPlannerState> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    console.error('[DayPlanner] Failed to load data from localStorage');
    return {};
  }
}

/**
 * Load (or initialize with demo data) the state for a specific date.
 */
export function loadDayData(dateKey: string): DayPlannerState {
  const all = loadAllData();
  if (all[dateKey]) return all[dateKey];

  // First launch: return demo tasks for today
  const isToday = dateKey === getTodayKey();
  return {
    date: dateKey,
    tasks: isToday ? DEMO_TASKS : [],
  };
}

/**
 * Persist the state for a specific date to localStorage.
 */
export function saveDayData(state: DayPlannerState): void {
  if (typeof window === 'undefined') return;
  try {
    const all = loadAllData();
    all[state.date] = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    console.error('[DayPlanner] Failed to save data to localStorage');
  }
}
