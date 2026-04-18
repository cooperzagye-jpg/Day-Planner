// ================================================
// Day Planner — Constants & Demo Data
// ================================================

import { Priority, PriorityConfig, Task } from './types';

/** localStorage key for persisting planner data */
export const STORAGE_KEY = 'day-planner-data';

/** Hours displayed in the timeline (6h → 23h) */
export const TIMELINE_HOURS = Array.from({ length: 18 }, (_, i) => i + 6);

/** Priority display configuration */
export const PRIORITY_CONFIG: Record<Priority, PriorityConfig> = {
  low: {
    label: 'Faible',
    color: '#4ade80',
    bg: '#f0fdf4',
    text: '#166534',
    border: 'border-low',
  },
  medium: {
    label: 'Moyen',
    color: '#fb923c',
    bg: '#fff7ed',
    text: '#9a3412',
    border: 'border-medium',
  },
  high: {
    label: 'Élevé',
    color: '#f43f5e',
    bg: '#fff1f2',
    text: '#9f1239',
    border: 'border-high',
  },
};

/** Demo tasks to show on first launch */
export const DEMO_TASKS: Task[] = [];
