// ============================================================
// DATABASE SCHEMA — Drizzle ORM Tables
// ============================================================

import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const habits = sqliteTable('habits', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  emoji: text('emoji').notNull().default('⭐'),
  color: text('color').notNull().default('#8B5CF6'),
  category: text('category').notNull().default('general'),
  type: text('type').notNull().default('simple'), // 'simple' | 'goal' | 'counter'
  goal: integer('goal').notNull().default(1),
  unit: text('unit').notNull().default(''),
  frequency: text('frequency').notNull().default('daily'), // 'daily' | 'weekly' | 'custom'
  frequencyDays: text('frequency_days'), // JSON array string e.g. "[1,3,5]"
  reminderTime: text('reminder_time'),
  archived: integer('archived', { mode: 'boolean' }).notNull().default(false),
  position: integer('position').notNull().default(0),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
});

export const habitEntries = sqliteTable('habit_entries', {
  id: text('id').primaryKey(),
  habitId: text('habit_id').notNull().references(() => habits.id, { onDelete: 'cascade' }),
  date: text('date').notNull(), // YYYY-MM-DD
  value: integer('value').notNull().default(1),
  completed: integer('completed', { mode: 'boolean' }).notNull().default(false),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
});

// Type exports inferred from schema
export type HabitInsert = typeof habits.$inferInsert;
export type HabitSelect = typeof habits.$inferSelect;
export type HabitEntryInsert = typeof habitEntries.$inferInsert;
export type HabitEntrySelect = typeof habitEntries.$inferSelect;
