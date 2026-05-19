// ============================================================
// CONSTANTS — Categories, habit colors, and default values
// ============================================================

import { HabitCategory } from '@/types';

export const HABIT_CATEGORIES: HabitCategory[] = [
  { id: 'health', label: 'Health', emoji: '💪', color: '#10B981' },
  { id: 'fitness', label: 'Fitness', emoji: '🏃', color: '#3B82F6' },
  { id: 'mindfulness', label: 'Mindfulness', emoji: '🧘', color: '#8B5CF6' },
  { id: 'productivity', label: 'Productivity', emoji: '📈', color: '#F59E0B' },
  { id: 'learning', label: 'Learning', emoji: '📚', color: '#EC4899' },
  { id: 'nutrition', label: 'Nutrition', emoji: '🥗', color: '#14B8A6' },
  { id: 'sleep', label: 'Sleep', emoji: '😴', color: '#6366F1' },
  { id: 'social', label: 'Social', emoji: '👥', color: '#F97316' },
  { id: 'creativity', label: 'Creativity', emoji: '🎨', color: '#A855F7' },
  { id: 'finance', label: 'Finance', emoji: '💰', color: '#22C55E' },
  { id: 'selfcare', label: 'Self Care', emoji: '🛁', color: '#E879F9' },
  { id: 'general', label: 'General', emoji: '⭐', color: '#64748B' },
];

export const HABIT_COLORS = [
  '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EC4899',
  '#6366F1', '#14B8A6', '#F97316', '#EF4444', '#22C55E',
  '#A855F7', '#06B6D4', '#E879F9', '#84CC16', '#64748B',
];

export const HABIT_EMOJIS = [
  '💪', '🏃', '📚', '🧘', '💧', '🥗', '😴', '✍️',
  '🎯', '🎨', '💰', '🎸', '🌱', '🧹', '📱', '🚶',
  '🏋️', '🚴', '🧠', '💊', '🦷', '🛁', '☀️', '🌙',
  '🍎', '🥤', '🚭', '📝', '🎓', '💻', '🤝', '⭐',
];

export const DEFAULT_HABIT = {
  emoji: '⭐',
  color: '#8B5CF6',
  category: 'general',
  type: 'simple' as const,
  goal: 1,
  unit: '',
  frequency: 'daily' as const,
};

export const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const DAYS_OF_WEEK_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
