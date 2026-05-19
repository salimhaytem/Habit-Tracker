// ============================================================
// HEATMAP — GitHub-style contribution heatmap
// ============================================================

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { MotiView } from 'moti';
import { useSettingsStore } from '@/stores/settingsStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS } from '@/styles/theme';
import { MONTHS } from '@/lib/constants';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, eachWeekOfInterval, startOfYear, getDay, getMonth, parseISO, subDays } from 'date-fns';

interface HeatmapProps {
  data: Record<string, { completed: number; total: number }>;
  year?: number;
  onDayPress?: (date: string) => void;
  cellSize?: number;
  cellGap?: number;
}

export function Heatmap({
  data,
  year,
  onDayPress,
  cellSize = 13,
  cellGap = 3,
}: HeatmapProps) {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);

  const currentYear = year ?? new Date().getFullYear();

  const { weeks, monthLabels } = useMemo(() => {
    const yearStart = startOfYear(new Date(currentYear, 0, 1));
    const today = new Date();
    const yearEnd = currentYear === today.getFullYear() ? today : new Date(currentYear, 11, 31);

    // Get all weeks in the year
    const weekStarts = eachWeekOfInterval(
      { start: yearStart, end: yearEnd },
      { weekStartsOn: 0 }
    );

    const weeks = weekStarts.map(weekStart => {
      const weekEnd = endOfWeek(weekStart, { weekStartsOn: 0 });
      const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

      return days.map(day => {
        const dateStr = format(day, 'yyyy-MM-dd');
        const dayData = data[dateStr];
        let level = 0;

        if (dayData && dayData.total > 0) {
          const pct = dayData.completed / dayData.total;
          if (pct > 0 && pct <= 0.25) level = 1;
          else if (pct <= 0.5) level = 2;
          else if (pct <= 0.75) level = 3;
          else if (pct > 0.75) level = 4;
        }

        return {
          date: dateStr,
          dayOfWeek: getDay(day),
          level,
          inRange: day >= yearStart && day <= yearEnd,
        };
      });
    });

    // Calculate month label positions
    const monthLabels: { month: number; x: number }[] = [];
    let lastMonth = -1;
    weekStarts.forEach((weekStart, i) => {
      const month = getMonth(weekStart);
      if (month !== lastMonth) {
        monthLabels.push({ month, x: i });
        lastMonth = month;
      }
    });

    return { weeks, monthLabels };
  }, [data, currentYear]);

  const totalWidth = weeks.length * (cellSize + cellGap);
  const totalHeight = 7 * (cellSize + cellGap);

  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: 'timing', duration: 600 }}
      style={styles.container}
    >
      {/* Month labels */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingLeft: 28 }]}
      >
        <View>
          {/* Month row */}
          <View style={[styles.monthRow, { width: totalWidth }]}>
            {monthLabels.map(({ month, x }, i) => (
              <Text
                key={i}
                style={[
                  styles.monthLabel,
                  { color: colors.textTertiary, left: x * (cellSize + cellGap) },
                ]}
              >
                {MONTHS[month]}
              </Text>
            ))}
          </View>

          {/* Grid */}
          <View style={styles.gridRow}>
            {/* Day labels */}
            <View style={styles.dayLabels}>
              {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((day, i) => (
                <Text
                  key={i}
                  style={[
                    styles.dayLabel,
                    { color: colors.textTertiary, height: cellSize + cellGap },
                  ]}
                >
                  {day}
                </Text>
              ))}
            </View>

            {/* Heatmap grid */}
            <Svg width={totalWidth} height={totalHeight}>
              {weeks.map((week, weekIndex) =>
                week.map((day, dayIndex) => {
                  if (!day.inRange) return null;
                  return (
                    <Rect
                      key={day.date}
                      x={weekIndex * (cellSize + cellGap)}
                      y={dayIndex * (cellSize + cellGap)}
                      width={cellSize}
                      height={cellSize}
                      rx={3}
                      ry={3}
                      fill={accent.heatmap[day.level]}
                      onPress={() => onDayPress?.(day.date)}
                    />
                  );
                })
              )}
            </Svg>
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <Text style={[styles.legendText, { color: colors.textTertiary }]}>Less</Text>
            {accent.heatmap.map((color, i) => (
              <View
                key={i}
                style={[styles.legendCell, { backgroundColor: color, width: cellSize, height: cellSize }]}
              />
            ))}
            <Text style={[styles.legendText, { color: colors.textTertiary }]}>More</Text>
          </View>
        </View>
      </ScrollView>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.base,
  },
  scrollContent: {
    paddingRight: SPACING.lg,
  },
  monthRow: {
    height: 20,
    position: 'relative',
    marginBottom: SPACING.xs,
  },
  monthLabel: {
    position: 'absolute',
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.xs,
  },
  gridRow: {
    flexDirection: 'row',
  },
  dayLabels: {
    width: 24,
    marginRight: 4,
  },
  dayLabel: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: 9,
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: SPACING.md,
    justifyContent: 'flex-end',
  },
  legendCell: {
    borderRadius: 2,
  },
  legendText: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.xs,
    marginHorizontal: 4,
  },
});
