// ============================================================
// DASHBOARD HEADER — Greeting + Date + Progress
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { useSettingsStore } from '@/stores/settingsStore';
import { useHabitStore } from '@/stores/habitStore';
import { FONT_FAMILY, FONT_SIZE, SPACING } from '@/styles/theme';
import { getGreeting, formatDate } from '@/lib/utils';

export function DashboardHeader() {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);
  const getTodayProgress = useHabitStore(s => s.getTodayProgress);
  const progress = getTodayProgress();

  return (
    <MotiView
      from={{ opacity: 0, translateY: -10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 500 }}
      style={styles.container}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.greeting, { color: colors.text }]}>
            {getGreeting()} 👋
          </Text>
          <Text style={[styles.date, { color: colors.textSecondary }]}>
            {formatDate(new Date(), 'EEEE, MMM d')}
          </Text>
        </View>

        {/* Mini progress indicator */}
        <View style={[styles.progressBadge, { backgroundColor: `${accent.primary}15` }]}>
          <Text style={[styles.progressNumber, { color: accent.primary }]}>
            {progress.completed}/{progress.total}
          </Text>
          <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>
            done
          </Text>
        </View>
      </View>

      {/* Progress bar */}
      {progress.total > 0 && (
        <View style={styles.barContainer}>
          <View style={[styles.barBackground, { backgroundColor: colors.surfaceElevated }]}>
            <MotiView
              from={{ width: '0%' }}
              animate={{ width: `${progress.percentage}%` as any }}
              transition={{ type: 'timing', duration: 800, delay: 300 }}
              style={[styles.barFill, { backgroundColor: accent.primary }]}
            />
          </View>
          <Text style={[styles.barPercentage, { color: colors.textTertiary }]}>
            {progress.percentage}%
          </Text>
        </View>
      )}
    </MotiView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE['2xl'],
  },
  date: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
  },
  progressBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 14,
    alignItems: 'center',
  },
  progressNumber: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.md,
  },
  progressLabel: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.xs,
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.base,
    gap: SPACING.sm,
  },
  barBackground: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  barPercentage: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.xs,
    width: 36,
    textAlign: 'right',
  },
});
