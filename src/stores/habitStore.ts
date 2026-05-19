// ============================================================
// HABIT STORE — Habit State Management + DB Operations
// ============================================================

import { create } from 'zustand';
import { eq, and, desc, asc } from 'drizzle-orm';
import { db } from '@/db/client';
import { habits, habitEntries } from '@/db/schema';
import { Habit, HabitEntry, HabitWithEntry, HabitType, HabitFrequency } from '@/types';
import { getToday, generateId, calculateStreak } from '@/lib/utils';

interface HabitState {
  habits: Habit[];
  todayEntries: HabitEntry[];
  isLoading: boolean;

  // Actions
  loadHabits: () => Promise<void>;
  loadTodayEntries: () => Promise<void>;
  createHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'archived' | 'position'>) => Promise<void>;
  updateHabit: (id: string, data: Partial<Habit>) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  archiveHabit: (id: string) => Promise<void>;
  toggleHabit: (habitId: string) => Promise<void>;
  incrementCounter: (habitId: string) => Promise<void>;
  decrementCounter: (habitId: string) => Promise<void>;
  setGoalValue: (habitId: string, value: number) => Promise<void>;
  getHabitEntries: (habitId: string) => Promise<HabitEntry[]>;
  getHabitCompletionDates: (habitId: string) => Promise<string[]>;
  getAllCompletionDates: () => Promise<string[]>;

  // Computed
  getHabitsWithEntries: () => HabitWithEntry[];
  getTodayProgress: () => { completed: number; total: number; percentage: number };
}

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],
  todayEntries: [],
  isLoading: false,

  loadHabits: async () => {
    try {
      const result = await db.select().from(habits)
        .where(eq(habits.archived, false))
        .orderBy(asc(habits.position));
      set({ habits: result as Habit[] });
    } catch (error) {
      console.error('Failed to load habits:', error);
    }
  },

  loadTodayEntries: async () => {
    const today = getToday();
    try {
      const result = await db.select().from(habitEntries)
        .where(eq(habitEntries.date, today));
      set({ todayEntries: result as HabitEntry[] });
    } catch (error) {
      console.error('Failed to load today entries:', error);
    }
  },

  createHabit: async (habitData) => {
    const id = generateId();
    const { habits: currentHabits } = get();
    const position = currentHabits.length;

    try {
      await db.insert(habits).values({
        id,
        ...habitData,
        archived: false,
        position,
      });
      await get().loadHabits();
    } catch (error) {
      console.error('Failed to create habit:', error);
    }
  },

  updateHabit: async (id, data) => {
    try {
      await db.update(habits).set(data).where(eq(habits.id, id));
      await get().loadHabits();
    } catch (error) {
      console.error('Failed to update habit:', error);
    }
  },

  deleteHabit: async (id) => {
    try {
      // Entries cascade-deleted via FK
      await db.delete(habits).where(eq(habits.id, id));
      await get().loadHabits();
      await get().loadTodayEntries();
    } catch (error) {
      console.error('Failed to delete habit:', error);
    }
  },

  archiveHabit: async (id) => {
    try {
      await db.update(habits).set({ archived: true }).where(eq(habits.id, id));
      await get().loadHabits();
    } catch (error) {
      console.error('Failed to archive habit:', error);
    }
  },

  toggleHabit: async (habitId) => {
    const today = getToday();
    const { todayEntries } = get();
    const existing = todayEntries.find(e => e.habitId === habitId);

    try {
      if (existing) {
        // Remove entry (uncheck)
        await db.delete(habitEntries).where(eq(habitEntries.id, existing.id));
      } else {
        // Create entry (check)
        await db.insert(habitEntries).values({
          id: generateId(),
          habitId,
          date: today,
          value: 1,
          completed: true,
        });
      }
      await get().loadTodayEntries();
    } catch (error) {
      console.error('Failed to toggle habit:', error);
    }
  },

  incrementCounter: async (habitId) => {
    const today = getToday();
    const { todayEntries } = get();
    const existing = todayEntries.find(e => e.habitId === habitId);
    const habit = get().habits.find(h => h.id === habitId);

    try {
      if (existing) {
        const newValue = existing.value + 1;
        const completed = habit ? newValue >= habit.goal : true;
        await db.update(habitEntries)
          .set({ value: newValue, completed })
          .where(eq(habitEntries.id, existing.id));
      } else {
        const completed = habit ? 1 >= habit.goal : true;
        await db.insert(habitEntries).values({
          id: generateId(),
          habitId,
          date: today,
          value: 1,
          completed,
        });
      }
      await get().loadTodayEntries();
    } catch (error) {
      console.error('Failed to increment counter:', error);
    }
  },

  decrementCounter: async (habitId) => {
    const today = getToday();
    const { todayEntries } = get();
    const existing = todayEntries.find(e => e.habitId === habitId);

    try {
      if (existing && existing.value > 0) {
        const newValue = existing.value - 1;
        if (newValue === 0) {
          await db.delete(habitEntries).where(eq(habitEntries.id, existing.id));
        } else {
          const habit = get().habits.find(h => h.id === habitId);
          const completed = habit ? newValue >= habit.goal : true;
          await db.update(habitEntries)
            .set({ value: newValue, completed })
            .where(eq(habitEntries.id, existing.id));
        }
        await get().loadTodayEntries();
      }
    } catch (error) {
      console.error('Failed to decrement counter:', error);
    }
  },

  setGoalValue: async (habitId, value) => {
    const today = getToday();
    const { todayEntries } = get();
    const existing = todayEntries.find(e => e.habitId === habitId);
    const habit = get().habits.find(h => h.id === habitId);

    try {
      if (existing) {
        const completed = habit ? value >= habit.goal : true;
        await db.update(habitEntries)
          .set({ value, completed })
          .where(eq(habitEntries.id, existing.id));
      } else if (value > 0) {
        const completed = habit ? value >= habit.goal : true;
        await db.insert(habitEntries).values({
          id: generateId(),
          habitId,
          date: today,
          value,
          completed,
        });
      }
      await get().loadTodayEntries();
    } catch (error) {
      console.error('Failed to set goal value:', error);
    }
  },

  getHabitEntries: async (habitId) => {
    try {
      const result = await db.select().from(habitEntries)
        .where(eq(habitEntries.habitId, habitId))
        .orderBy(desc(habitEntries.date));
      return result as HabitEntry[];
    } catch (error) {
      console.error('Failed to get habit entries:', error);
      return [];
    }
  },

  getHabitCompletionDates: async (habitId) => {
    try {
      const result = await db.select({ date: habitEntries.date })
        .from(habitEntries)
        .where(and(
          eq(habitEntries.habitId, habitId),
          eq(habitEntries.completed, true),
        ))
        .orderBy(desc(habitEntries.date));
      return result.map(r => r.date);
    } catch (error) {
      console.error('Failed to get completion dates:', error);
      return [];
    }
  },

  getAllCompletionDates: async () => {
    try {
      const result = await db.select({ date: habitEntries.date })
        .from(habitEntries)
        .where(eq(habitEntries.completed, true))
        .orderBy(desc(habitEntries.date));
      return result.map(r => r.date);
    } catch (error) {
      console.error('Failed to get all completion dates:', error);
      return [];
    }
  },

  getHabitsWithEntries: () => {
    const { habits: allHabits, todayEntries } = get();
    return allHabits.map(habit => {
      const todayEntry = todayEntries.find(e => e.habitId === habit.id) || null;
      return {
        ...habit,
        todayEntry,
        currentStreak: 0, // calculated async separately
      };
    });
  },

  getTodayProgress: () => {
    const { habits: allHabits, todayEntries } = get();
    const activeHabits = allHabits.filter(h => !h.archived);
    const completedEntries = todayEntries.filter(e => e.completed);
    const total = activeHabits.length;
    const completed = completedEntries.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  },
}));
