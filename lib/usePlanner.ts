// ================================================
// Day Planner — usePlanner Hook
// Central state management for tasks + persistence
// ================================================

'use client';

import { useReducer, useEffect, useCallback } from 'react';
import { Task, TaskFormData, DayPlannerState } from '@/lib/types';
import { loadDayData, saveDayData, generateId, getTodayKey } from '@/lib/utils';

// ── Action Types ───────────────────────────────
type Action =
  | { type: 'INIT';         payload: DayPlannerState }
  | { type: 'ADD_TASK';     payload: TaskFormData }
  | { type: 'UPDATE_TASK';  payload: { id: string; data: TaskFormData } }
  | { type: 'DELETE_TASK';  payload: string }
  | { type: 'SET_DATE';     payload: string };

// ── Reducer ────────────────────────────────────
function plannerReducer(state: DayPlannerState, action: Action): DayPlannerState {
  switch (action.type) {
    case 'INIT':
      return action.payload;

    case 'ADD_TASK': {
      const newTask: Task = {
        ...action.payload,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      return { ...state, tasks: [...state.tasks, newTask] };
    }

    case 'UPDATE_TASK': {
      const updated = state.tasks.map(t =>
        t.id === action.payload.id
          ? { ...t, ...action.payload.data }
          : t
      );
      return { ...state, tasks: updated };
    }

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.payload),
      };

    case 'SET_DATE':
      return { ...state, date: action.payload };

    default:
      return state;
  }
}

// ── Initial State ──────────────────────────────
const INITIAL_STATE: DayPlannerState = {
  date: getTodayKey(),
  tasks: [],
};

// ── Hook ───────────────────────────────────────
export function usePlanner() {
  const [state, dispatch] = useReducer(plannerReducer, INITIAL_STATE);

  // Load data for the current date on mount / date change
  useEffect(() => {
    const data = loadDayData(state.date);
    dispatch({ type: 'INIT', payload: data });
  }, [state.date]);

  // Persist to localStorage whenever tasks change
  useEffect(() => {
    // Avoid persisting the empty initial state before load
    if (state.tasks.length > 0 || state.date !== getTodayKey()) {
      saveDayData(state);
    }
  }, [state]);

  // ── Actions ──────────────────────────────────
  const addTask = useCallback((data: TaskFormData) => {
    dispatch({ type: 'ADD_TASK', payload: data });
  }, []);

  const updateTask = useCallback((id: string, data: TaskFormData) => {
    dispatch({ type: 'UPDATE_TASK', payload: { id, data } });
  }, []);

  const deleteTask = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const setDate = useCallback((date: string) => {
    dispatch({ type: 'SET_DATE', payload: date });
  }, []);

  return {
    state,
    actions: { addTask, updateTask, deleteTask, setDate },
  };
}
