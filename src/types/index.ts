// ============================================================
// TYPES — Habit Tracker Core Type Definitions
// ============================================================

export type HabitType = 'simple' | 'goal' | 'counter';

export type HabitFrequency = 'daily' | 'weekly' | 'custom';

export type ThemeMode = 'dark' | 'light' | 'amoled';

export type AccentColor = 'purple' | 'blue' | 'emerald' | 'orange' | 'pink';

export interface Habit {
  id: string;
  title: string;
  emoji: string;
  color: string;
  category: string;
  type: HabitType;
  goal: number;
  unit: string;
  frequency: HabitFrequency;
  frequencyDays: string | null;
  reminderTime: string | null;
  archived: boolean;
  position: number;
  createdAt: string;
}

export interface HabitEntry {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  value: number;
  completed: boolean;
  createdAt: string;
}

export interface HabitWithEntry extends Habit {
  todayEntry: HabitEntry | null;
  currentStreak: number;
}

export interface DayData {
  date: string;
  count: number;
  total: number;
  percentage: number;
}

export interface StreakData {
  currentStreak: number;
  bestStreak: number;
  totalCompletions: number;
}

export interface StatsData {
  completionRate: number;
  totalCompletions: number;
  activeDays: number;
  currentStreak: number;
  bestStreak: number;
  weeklyData: number[];
  monthlyData: number[];
}

export interface HabitCategory {
  id: string;
  label: string;
  emoji: string;
  color: string;
}
