// ============================================================
// SETTINGS STORE — Theme & Preferences (persisted via MMKV)
// ============================================================

import { create } from 'zustand';
import { ThemeMode, AccentColor } from '@/types';
import { THEME_COLORS, ACCENT_COLORS, ThemeColors } from '@/styles/theme';

interface SettingsState {
  theme: ThemeMode;
  accentColor: AccentColor;
  hasCompletedOnboarding: boolean;

  // Computed
  colors: ThemeColors;
  accent: typeof ACCENT_COLORS.purple;

  // Actions
  setTheme: (theme: ThemeMode) => void;
  setAccentColor: (color: AccentColor) => void;
  completeOnboarding: () => void;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  theme: 'dark',
  accentColor: 'purple',
  hasCompletedOnboarding: false,

  // Computed values
  colors: THEME_COLORS.dark,
  accent: ACCENT_COLORS.purple,

  setTheme: (theme) =>
    set({
      theme,
      colors: THEME_COLORS[theme],
    }),

  setAccentColor: (accentColor) =>
    set({
      accentColor,
      accent: ACCENT_COLORS[accentColor],
    }),

  completeOnboarding: () =>
    set({ hasCompletedOnboarding: true }),
}));
