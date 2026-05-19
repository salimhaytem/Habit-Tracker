// ============================================================
// THEME — Design Token System
// ============================================================

import { ThemeMode, AccentColor } from '@/types';

// ── Accent Color Palettes ──────────────────────────────────
export const ACCENT_COLORS: Record<AccentColor, { primary: string; glow: string; light: string; heatmap: string[] }> = {
  purple: {
    primary: '#8B5CF6',
    glow: 'rgba(139, 92, 246, 0.15)',
    light: '#A78BFA',
    heatmap: ['#1C1533', '#3B1F6E', '#6D28D9', '#8B5CF6', '#C4B5FD'],
  },
  blue: {
    primary: '#3B82F6',
    glow: 'rgba(59, 130, 246, 0.15)',
    light: '#60A5FA',
    heatmap: ['#172554', '#1E3A8A', '#2563EB', '#3B82F6', '#93C5FD'],
  },
  emerald: {
    primary: '#10B981',
    glow: 'rgba(16, 185, 129, 0.15)',
    light: '#34D399',
    heatmap: ['#022C22', '#064E3B', '#059669', '#10B981', '#6EE7B7'],
  },
  orange: {
    primary: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.15)',
    light: '#FBBF24',
    heatmap: ['#451A03', '#78350F', '#D97706', '#F59E0B', '#FCD34D'],
  },
  pink: {
    primary: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.15)',
    light: '#F472B6',
    heatmap: ['#500724', '#831843', '#DB2777', '#EC4899', '#F9A8D4'],
  },
};

// ── Theme Definitions ──────────────────────────────────────
export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  surfacePressed: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  borderLight: string;
  success: string;
  warning: string;
  error: string;
  cardGradientStart: string;
  cardGradientEnd: string;
  tabBar: string;
  tabBarBorder: string;
  overlay: string;
}

const darkColors: ThemeColors = {
  background: '#0A0A0F',
  surface: '#13131D',
  surfaceElevated: '#1C1C2E',
  surfacePressed: '#252540',
  text: '#F0F0F8',
  textSecondary: '#8888A8',
  textTertiary: '#555570',
  border: 'rgba(255, 255, 255, 0.06)',
  borderLight: 'rgba(255, 255, 255, 0.03)',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  cardGradientStart: 'rgba(255, 255, 255, 0.04)',
  cardGradientEnd: 'rgba(255, 255, 255, 0.01)',
  tabBar: 'rgba(10, 10, 15, 0.92)',
  tabBarBorder: 'rgba(255, 255, 255, 0.04)',
  overlay: 'rgba(0, 0, 0, 0.6)',
};

const lightColors: ThemeColors = {
  background: '#F8F8FC',
  surface: '#FFFFFF',
  surfaceElevated: '#F0F0F8',
  surfacePressed: '#E8E8F0',
  text: '#1A1A2E',
  textSecondary: '#666680',
  textTertiary: '#9999B0',
  border: 'rgba(0, 0, 0, 0.06)',
  borderLight: 'rgba(0, 0, 0, 0.03)',
  success: '#059669',
  warning: '#D97706',
  error: '#DC2626',
  cardGradientStart: 'rgba(0, 0, 0, 0.02)',
  cardGradientEnd: 'rgba(0, 0, 0, 0.00)',
  tabBar: 'rgba(248, 248, 252, 0.92)',
  tabBarBorder: 'rgba(0, 0, 0, 0.06)',
  overlay: 'rgba(0, 0, 0, 0.3)',
};

const amoledColors: ThemeColors = {
  ...darkColors,
  background: '#000000',
  surface: '#0A0A0F',
  surfaceElevated: '#141420',
  tabBar: 'rgba(0, 0, 0, 0.95)',
};

export const THEME_COLORS: Record<ThemeMode, ThemeColors> = {
  dark: darkColors,
  light: lightColors,
  amoled: amoledColors,
};

// ── Typography ─────────────────────────────────────────────
export const FONT_FAMILY = {
  regular: 'Inter-Regular',
  medium: 'Inter-Medium',
  semiBold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
};

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  '2xl': 30,
  '3xl': 36,
  '4xl': 48,
};

// ── Spacing ────────────────────────────────────────────────
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
};

// ── Border Radius ──────────────────────────────────────────
export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  full: 9999,
};

// ── Shadows ────────────────────────────────────────────────
export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  }),
};
