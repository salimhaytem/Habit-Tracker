// ============================================================
// CALENDAR SCREEN — Annual heatmap + daily breakdown
// ============================================================

import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Platform } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { MotiView } from 'moti';
import { Heatmap } from '@/components/heatmap/Heatmap';
import { Card } from '@/components/ui/Card';
import { useSettingsStore } from '@/stores/settingsStore';
import { useHabitStore } from '@/stores/habitStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS } from '@/styles/theme';
import { formatDate } from '@/lib/utils';
import { format, subDays } from 'date-fns';
import { eq, and } from 'drizzle-orm';
import { db } from '@/db/client';
import { habitEntries, habits } from '@/db/schema';

export default function CalendarScreen() {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);
  const allHabits = useHabitStore(s => s.habits);

  const [heatmapData, setHeatmapData] = useState<Record<string, { completed: number; total: number }>>({});
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedDayEntries, setSelectedDayEntries] = useState<{ emoji: string; title: string; completed: boolean; value: number; goal: number }[]>([]);
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadHeatmapData();
    }, [selectedHabitId, allHabits])
  );

  const loadHeatmapData = async () => {
    try {
      let entries;
      if (selectedHabitId) {
        entries = await db.select().from(habitEntries)
          .where(eq(habitEntries.habitId, selectedHabitId));
      } else {
        entries = await db.select().from(habitEntries);
      }

      const data: Record<string, { completed: number; total: number }> = {};
      const habitCount = selectedHabitId ? 1 : allHabits.length;

      for (const entry of entries) {
        if (!data[entry.date]) {
          data[entry.date] = { completed: 0, total: habitCount };
        }
        if (entry.completed) {
          data[entry.date].completed++;
        }
      }

      setHeatmapData(data);
    } catch (error) {
      console.error('Failed to load heatmap data:', error);
    }
  };

  const handleDayPress = async (date: string) => {
    setSelectedDate(date);

    try {
      const dayEntries = await db.select({
        emoji: habits.emoji,
        title: habits.title,
        completed: habitEntries.completed,
        value: habitEntries.value,
        goal: habits.goal,
      })
        .from(habitEntries)
        .innerJoin(habits, eq(habitEntries.habitId, habits.id))
        .where(eq(habitEntries.date, date));

      setSelectedDayEntries(dayEntries.map(e => ({
        emoji: e.emoji,
        title: e.title,
        completed: !!e.completed,
        value: e.value,
        goal: e.goal,
      })));
    } catch (error) {
      console.error('Failed to load day entries:', error);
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
          <Text style={[styles.title, { color: colors.text }]}>Calendar</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your consistency over time
          </Text>
        </MotiView>

        {/* Habit Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          <Pressable
            onPress={() => setSelectedHabitId(null)}
            style={[
              styles.filterChip,
              {
                backgroundColor: !selectedHabitId ? `${accent.primary}20` : colors.surface,
                borderColor: !selectedHabitId ? accent.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.filterText,
                { color: !selectedHabitId ? accent.primary : colors.textSecondary },
              ]}
            >
              All Habits
            </Text>
          </Pressable>
          {allHabits.map(h => (
            <Pressable
              key={h.id}
              onPress={() => setSelectedHabitId(h.id)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: selectedHabitId === h.id ? `${h.color}20` : colors.surface,
                  borderColor: selectedHabitId === h.id ? h.color : colors.border,
                },
              ]}
            >
              <Text style={{ fontSize: 14 }}>{h.emoji}</Text>
              <Text
                style={[
                  styles.filterText,
                  { color: selectedHabitId === h.id ? h.color : colors.textSecondary },
                ]}
                numberOfLines={1}
              >
                {h.title}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Heatmap */}
        <Card padding={SPACING.lg} style={styles.heatmapCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {new Date().getFullYear()} Overview
          </Text>
          <Heatmap data={heatmapData} onDayPress={handleDayPress} />
        </Card>

        {/* Selected Day Detail */}
        {selectedDate && (
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
          >
            <Card padding={SPACING.lg} style={styles.dayDetail}>
              <View style={styles.dayHeader}>
                <Text style={[styles.dayDate, { color: colors.text }]}>
                  {formatDate(selectedDate, 'EEEE, MMMM d, yyyy')}
                </Text>
                <Pressable onPress={() => setSelectedDate(null)}>
                  <Text style={[styles.closeBtn, { color: colors.textTertiary }]}>✕</Text>
                </Pressable>
              </View>

              {selectedDayEntries.length === 0 ? (
                <Text style={[styles.noEntries, { color: colors.textTertiary }]}>
                  No habits tracked on this day
                </Text>
              ) : (
                selectedDayEntries.map((entry, i) => (
                  <View key={i} style={[styles.dayEntry, { borderTopColor: colors.border }]}>
                    <Text style={{ fontSize: 18 }}>{entry.emoji}</Text>
                    <Text style={[styles.dayEntryTitle, { color: colors.text }]}>{entry.title}</Text>
                    <Text style={[styles.dayEntryStatus, { color: entry.completed ? accent.primary : colors.textTertiary }]}>
                      {entry.completed ? '✓' : '○'}
                    </Text>
                  </View>
                ))
              )}
            </Card>
          </MotiView>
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
    paddingBottom: SPACING.lg,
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
  filterScroll: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  filterText: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.sm,
    maxWidth: 100,
  },
  heatmapCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.sm,
  },
  dayDetail: {
    marginHorizontal: SPACING.lg,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  dayDate: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.base,
  },
  closeBtn: {
    fontSize: 18,
    padding: 4,
  },
  dayEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
  },
  dayEntryTitle: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.base,
    flex: 1,
  },
  dayEntryStatus: {
    fontSize: 18,
    fontFamily: FONT_FAMILY.bold,
  },
  noEntries: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.base,
    textAlign: 'center',
    paddingVertical: SPACING.lg,
  },
});
