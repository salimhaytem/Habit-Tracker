// ============================================================
// UTILS — Helper Functions
// ============================================================

import { format, startOfDay, subDays, differenceInCalendarDays, eachDayOfInterval, startOfWeek, endOfWeek, startOfYear, endOfYear, isSameDay, parseISO, isToday, isYesterday } from 'date-fns';

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getToday(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

/**
 * Format a date string
 */
export function formatDate(date: string | Date, fmt: string = 'MMM d, yyyy'): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, fmt);
}

/**
 * Get a friendly greeting based on time of day
 */
export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/**
 * Calculate current streak from an array of completion dates (sorted desc)
 */
export function calculateStreak(completedDates: string[]): number {
  if (completedDates.length === 0) return 0;

  const sorted = [...completedDates].sort().reverse(); // newest first
  const today = getToday();

  let streak = 0;
  let checkDate = today;

  // If today isn't completed, check if yesterday was (allow 1 day gap)
  if (sorted[0] !== today) {
    const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
    if (sorted[0] !== yesterday) return 0;
    checkDate = yesterday;
  }

  for (const date of sorted) {
    if (date === checkDate) {
      streak++;
      checkDate = format(subDays(parseISO(checkDate), 1), 'yyyy-MM-dd');
    } else if (date < checkDate) {
      break;
    }
  }

  return streak;
}

/**
 * Calculate best (longest) streak from dates
 */
export function calculateBestStreak(completedDates: string[]): number {
  if (completedDates.length === 0) return 0;

  const sorted = [...completedDates].sort(); // oldest first
  let bestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sorted.length; i++) {
    const diff = differenceInCalendarDays(parseISO(sorted[i]), parseISO(sorted[i - 1]));
    if (diff === 1) {
      currentStreak++;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else if (diff > 1) {
      currentStreak = 1;
    }
  }

  return bestStreak;
}

/**
 * Generate heatmap data for a year
 */
export function generateYearDates(year?: number): string[] {
  const y = year ?? new Date().getFullYear();
  const start = startOfYear(new Date(y, 0, 1));
  const end = endOfYear(new Date(y, 0, 1));

  return eachDayOfInterval({ start, end }).map(d => format(d, 'yyyy-MM-dd'));
}

/**
 * Get heatmap intensity level (0-4) from completion percentage
 */
export function getHeatmapLevel(completed: number, total: number): number {
  if (total === 0 || completed === 0) return 0;
  const pct = completed / total;
  if (pct <= 0.25) return 1;
  if (pct <= 0.5) return 2;
  if (pct <= 0.75) return 3;
  return 4;
}

/**
 * Generate a UUID v4
 */
export function generateId(): string {
  // Simple UUID v4 without external dependency for consistency
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Format a number with ordinal suffix (1st, 2nd, 3rd...)
 */
export function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
