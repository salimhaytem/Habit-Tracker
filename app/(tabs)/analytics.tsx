// ============================================================
// ANALYTICS SCREEN — Statistics overview
// ============================================================

import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Platform } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { MotiView } from 'moti';
import { StatsOverview } from '@/components/stats/StatsOverview';
import { WeeklyBarChart } from '@/components/stats/WeeklyBarChart';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { Card } from '@/components/ui/Card';
import { useSettingsStore } from '@/stores/settingsStore';
import { useHabitStore } from '@/stores/habitStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS } from '@/styles/theme';
import { calculateStreak, calculateBestStreak, getToday } from '@/lib/utils';
import { format, subDays, eachDayOfInterval } from 'date-fns';
import { eq, and, gte, lte } from 'drizzle-orm';
import { db } from '@/db/client';
import { habitEntries } from '@/db/schema';

export default function AnalyticsScreen() {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);
  const allHabits = useHabitStore(s => s.habits);

  const [stats, setStats] = useState({
    currentStreak: 0,
    bestStreak: 0,
    completionRate: 0,
    totalCompletions: 0,
    activeDays: 0,
  });
  const [weeklyData, setWeeklyData] = useState<{ date: string; completed: number; total: number }[]>([]);
  const [habitStats, setHabitStats] = useState<{ emoji: string; title: string; rate: number; color: string }[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [allHabits])
  );

  const loadStats = async () => {
    try {
      const today = getToday();
      const thirtyDaysAgo = format(subDays(new Date(), 30), 'yyyy-MM-dd');

      // Get all completion dates
      const allEntries = await db.select().from(habitEntries)
        .where(eq(habitEntries.completed, true));

      const allDates = [...new Set(allEntries.map(e => e.date))].sort();
      const allCompletionDates = allEntries.map(e => e.date);

      // Current streak (days with at least one habit completed)
      const uniqueDates = [...new Set(allCompletionDates)].sort().reverse();
      const currentStreak = calculateStreak(uniqueDates);
      const bestStreak = calculateBestStreak([...new Set(allCompletionDates)].sort());

      // 30-day completion rate
      const recentEntries = allEntries.filter(e => e.date >= thirtyDaysAgo);
      const recentDays = 30;
      const totalPossible = recentDays * allHabits.length;
      const completionRate = totalPossible > 0
        ? Math.round((recentEntries.length / totalPossible) * 100)
        : 0;

      setStats({
        currentStreak,
        bestStreak,
        completionRate,
        totalCompletions: allEntries.length,
        activeDays: allDates.length,
      });

      // Weekly data
      const weekDays = eachDayOfInterval({
        start: subDays(new Date(), 6),
        end: new Date(),
      });

      const weekly = weekDays.map(day => {
        const dateStr = format(day, 'yyyy-MM-dd');
        const dayEntries = allEntries.filter(e => e.date === dateStr);
        return {
          date: dateStr,
          completed: dayEntries.length,
          total: allHabits.length,
        };
      });
      setWeeklyData(weekly);

      // Per-habit stats
      const habitStatsArr = [];
      for (const habit of allHabits) {
        const habitEntries = allEntries.filter(e => e.habitId === habit.id);
        const recent = habitEntries.filter(e => e.date >= thirtyDaysAgo);
        const rate = recentDays > 0 ? Math.round((recent.length / recentDays) * 100) : 0;
        habitStatsArr.push({
          emoji: habit.emoji,
          title: habit.title,
          rate,
          color: habit.color,
        });
      }
      habitStatsArr.sort((a, b) => b.rate - a.rate);
      setHabitStats(habitStatsArr);

    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={styles.header}
        >
          <Text style={[styles.title, { color: colors.text }]}>Analytics</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your habit insights
          </Text>
        </MotiView>

        {/* Overall Progress */}
        <View style={styles.progressSection}>
          <CircularProgress
            progress={stats.completionRate}
            size={140}
            strokeWidth={10}
            label="30-day rate"
          />
        </View>

        {/* Stats Grid */}
        <StatsOverview
          currentStreak={stats.currentStreak}
          bestStreak={stats.bestStreak}
          completionRate={stats.completionRate}
          totalCompletions={stats.totalCompletions}
          activeDays={stats.activeDays}
        />

        {/* Weekly Chart */}
        {weeklyData.length > 0 && (
          <View style={styles.section}>
            <WeeklyBarChart data={weeklyData} />
          </View>
        )}

        {/* Per-Habit Breakdown */}
        {habitStats.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Habit Breakdown</Text>
            {habitStats.map((h, i) => (
              <MotiView
                key={i}
                from={{ opacity: 0, translateX: -10 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 300, delay: i * 60 }}
              >
                <Card padding={SPACING.md} style={styles.habitStatRow}>
                  <Text style={{ fontSize: 24 }}>{h.emoji}</Text>
                  <View style={styles.habitStatContent}>
                    <Text style={[styles.habitStatTitle, { color: colors.text }]} numberOfLines={1}>
                      {h.title}
                    </Text>
                    <View style={styles.habitStatBar}>
                      <View style={[styles.habitStatBarBg, { backgroundColor: colors.surfaceElevated }]}>
                        <MotiView
                          from={{ width: '0%' }}
                          animate={{ width: `${h.rate}%` as any }}
                          transition={{ type: 'timing', duration: 800, delay: i * 100 }}
                          style={[styles.habitStatBarFill, { backgroundColor: h.color }]}
                        />
                      </View>
                    </View>
                  </View>
                  <Text style={[styles.habitStatRate, { color: h.color }]}>{h.rate}%</Text>
                </Card>
              </MotiView>
            ))}
          </View>
        )}

        {allHabits.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📊</Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No Data Yet</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Create habits and start tracking to see your analytics here.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.base,
  },
  title: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE['2xl'],
  },
  subtitle: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
  },
  progressSection: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
  },
  sectionTitle: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.md,
  },
  habitStatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  habitStatContent: {
    flex: 1,
  },
  habitStatTitle: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.base,
    marginBottom: 6,
  },
  habitStatBar: {
    width: '100%',
  },
  habitStatBarBg: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  habitStatBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  habitStatRate: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.base,
    width: 45,
    textAlign: 'right',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING['4xl'],
  },
  emptyEmoji: { fontSize: 48, marginBottom: SPACING.base },
  emptyTitle: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.xl,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.base,
    textAlign: 'center',
    lineHeight: 22,
  },
});
