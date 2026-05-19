// ============================================================
// STATS OVERVIEW — Streak, completion rate, and activity cards
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { Card } from '@/components/ui/Card';
import { useSettingsStore } from '@/stores/settingsStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS } from '@/styles/theme';

interface StatCardProps {
  emoji: string;
  label: string;
  value: string | number;
  subtitle?: string;
  index?: number;
  accentColor?: string;
}

function StatCard({ emoji, label, value, subtitle, index = 0, accentColor }: StatCardProps) {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'timing', duration: 400, delay: index * 100 }}
      style={styles.statCardWrapper}
    >
      <Card padding={SPACING.base}>
        <Text style={styles.statEmoji}>{emoji}</Text>
        <Text style={[styles.statValue, { color: accentColor || accent.primary }]}>
          {value}
        </Text>
        <Text style={[styles.statLabel, { color: colors.text }]}>{label}</Text>
        {subtitle && (
          <Text style={[styles.statSubtitle, { color: colors.textTertiary }]}>{subtitle}</Text>
        )}
      </Card>
    </MotiView>
  );
}

interface StatsOverviewProps {
  currentStreak: number;
  bestStreak: number;
  completionRate: number;
  totalCompletions: number;
  activeDays: number;
}

export function StatsOverview({
  currentStreak,
  bestStreak,
  completionRate,
  totalCompletions,
  activeDays,
}: StatsOverviewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        <StatCard
          emoji="🔥"
          label="Current Streak"
          value={currentStreak}
          subtitle={`${currentStreak === 1 ? 'day' : 'days'}`}
          index={0}
        />
        <StatCard
          emoji="⭐"
          label="Best Streak"
          value={bestStreak}
          subtitle={`${bestStreak === 1 ? 'day' : 'days'}`}
          index={1}
        />
        <StatCard
          emoji="📊"
          label="Completion"
          value={`${completionRate}%`}
          subtitle="last 30 days"
          index={2}
        />
        <StatCard
          emoji="✅"
          label="Completed"
          value={totalCompletions}
          subtitle="total entries"
          index={3}
        />
        <StatCard
          emoji="📅"
          label="Active Days"
          value={activeDays}
          subtitle="days tracked"
          index={4}
        />
        <StatCard
          emoji="💪"
          label="Habits"
          value={totalCompletions > 0 ? Math.round(totalCompletions / Math.max(activeDays, 1)) : 0}
          subtitle="per day avg"
          index={5}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  statCardWrapper: {
    width: '47%',
    flexGrow: 1,
  },
  statEmoji: {
    fontSize: 28,
    marginBottom: SPACING.sm,
  },
  statValue: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE['2xl'],
  },
  statLabel: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
  },
  statSubtitle: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
});
