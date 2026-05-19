// ============================================================
// DATABASE CLIENT — SQLite + Drizzle ORM Setup
// ============================================================

import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import * as schema from './schema';

// Open database synchronously
const expoDb = openDatabaseSync('habittracker.db');

// Enable WAL mode for better performance
expoDb.execSync('PRAGMA journal_mode = WAL;');
expoDb.execSync('PRAGMA foreign_keys = ON;');

// Create Drizzle client
export const db = drizzle(expoDb, { schema });

// Initialize tables (run on first app load)
export function initializeDatabase() {
  expoDb.execSync(`
    CREATE TABLE IF NOT EXISTS habits (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      emoji TEXT NOT NULL DEFAULT '⭐',
      color TEXT NOT NULL DEFAULT '#8B5CF6',
      category TEXT NOT NULL DEFAULT 'general',
      type TEXT NOT NULL DEFAULT 'simple',
      goal INTEGER NOT NULL DEFAULT 1,
      unit TEXT NOT NULL DEFAULT '',
      frequency TEXT NOT NULL DEFAULT 'daily',
      frequency_days TEXT,
      reminder_time TEXT,
      archived INTEGER NOT NULL DEFAULT 0,
      position INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  expoDb.execSync(`
    CREATE TABLE IF NOT EXISTS habit_entries (
      id TEXT PRIMARY KEY NOT NULL,
      habit_id TEXT NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
      date TEXT NOT NULL,
      value INTEGER NOT NULL DEFAULT 1,
      completed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Create indexes for performance
  expoDb.execSync(`
    CREATE INDEX IF NOT EXISTS idx_entries_habit_date ON habit_entries(habit_id, date);
  `);
  expoDb.execSync(`
    CREATE INDEX IF NOT EXISTS idx_entries_date ON habit_entries(date);
  `);
  expoDb.execSync(`
    CREATE INDEX IF NOT EXISTS idx_habits_archived ON habits(archived);
  `);
}
