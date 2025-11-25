"use client";
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type PlanItem = { name: string; sets: number; reps: number; completed?: boolean };
export type LogItem = { exercise: string; sets: number; reps: number; date: string };

type State = {
  plan: PlanItem[];
  logs: LogItem[];
  toggleComplete: (index: number) => void;
  addLog: (log: LogItem) => void;
  removeLog: (index: number) => void;
};

const defaultPlan: PlanItem[] = [
  { name: 'Push Ups', sets: 3, reps: 12 },
  { name: 'Squats', sets: 3, reps: 15 },
  { name: 'Plank (sec)', sets: 3, reps: 45 },
];

export const useWorkoutStore = create<State>()(
  persist(
    (set) => ({
      plan: defaultPlan,
      logs: [],
      toggleComplete: (index) => set((s) => ({
        plan: s.plan.map((it, i) => i === index ? { ...it, completed: !it.completed } : it)
      })),
      addLog: (log) => set((s) => ({ logs: [log, ...s.logs] })),
      removeLog: (index) => set((s) => ({ logs: s.logs.filter((_,i)=> i!==index) })),
    }),
    { name: 'fittrack-store' }
  )
);
