// ================================================
// Day Planner — Type Definitions
// ================================================

/** Priority levels for tasks */
export type Priority = 'low' | 'medium' | 'high';

/** A single task/event in the planner */
export interface Task {
  id: string;
  title: string;
  description: string;
  startTime: string;   // "HH:MM" format, e.g. "09:00"
  endTime: string;     // "HH:MM" format, e.g. "10:30"
  priority: Priority;
  createdAt: string;   // ISO date string
}

/** Form data used when creating or editing a task */
export type TaskFormData = Omit<Task, 'id' | 'createdAt'>;

/** The complete planner state for a single day */
export interface DayPlannerState {
  date: string;        // ISO date string, e.g. "2025-04-15"
  tasks: Task[];
}

/** Priority config for labels and colors */
export interface PriorityConfig {
  label: string;
  color: string;
  bg: string;
  text: string;
  border: string;
}

/** Stats derived from tasks */
export interface DayStats {
  total: number;
  byPriority: Record<Priority, number>;
  totalMinutes: number;
  completionPercentage: number;
}
