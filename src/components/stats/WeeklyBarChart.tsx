// ============================================================
// WEEKLY BAR CHART — 7-day completion bars
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { Card } from '@/components/ui/Card';
import { useSettingsStore } from '@/stores/settingsStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS } from '@/styles/theme';
import { DAYS_OF_WEEK } from '@/lib/constants';
import { format, subDays } from 'date-fns';

interface WeeklyBarChartProps {
  data: { date: string; completed: number; total: number }[];
}

export function WeeklyBarChart({ data }: WeeklyBarChartProps) {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);

  const maxValue = Math.max(...data.map(d => d.total), 1);
  const today = format(new Date(), 'yyyy-MM-dd');

  return (
    <Card padding={SPACING.lg}>
      <Text style={[styles.title, { color: colors.text }]}>This Week</Text>

      <View style={styles.chart}>
        {data.map((day, i) => {
          const height = day.total > 0 ? (day.completed / maxValue) * 100 : 0;
          const bgHeight = day.total > 0 ? (day.total / maxValue) * 100 : 20;
          const isToday = day.date === today;
          const dayLabel = DAYS_OF_WEEK[new Date(day.date).getDay()];

          return (
            <View key={day.date} style={styles.barColumn}>
              <View style={styles.barContainer}>
                {/* Background bar */}
                <View
                  style={[
                    styles.barBg,
                    {
                      height: `${bgHeight}%`,
                      backgroundColor: colors.surfaceElevated,
                    },
                  ]}
                />
                {/* Fill bar */}
                <MotiView
                  from={{ height: '0%' }}
                  animate={{ height: `${height}%` as any }}
                  transition={{ type: 'timing', duration: 600, delay: i * 80 }}
                  style={[
                    styles.barFill,
                    {
                      backgroundColor: isToday ? accent.primary : `${accent.primary}80`,
                    },
                  ]}
                />
              </View>

              <Text
                style={[
                  styles.dayLabel,
                  {
                    color: isToday ? accent.primary : colors.textTertiary,
                    fontFamily: isToday ? FONT_FAMILY.bold : FONT_FAMILY.regular,
                  },
                ]}
              >
                {dayLabel}
              </Text>

              <Text style={[styles.countLabel, { color: colors.textTertiary }]}>
                {day.completed}
              </Text>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.lg,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    width: 20,
    height: 100,
    justifyContent: 'flex-end',
    marginBottom: SPACING.sm,
    position: 'relative',
  },
  barBg: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 6,
  },
  barFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 6,
  },
  dayLabel: {
    fontSize: FONT_SIZE.xs,
    marginBottom: 2,
  },
  countLabel: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.regular,
  },
});
