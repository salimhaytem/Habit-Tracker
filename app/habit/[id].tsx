// ============================================================
// HABIT DETAIL SCREEN — History, stats, edit, delete
// ============================================================

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Alert, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import { Card } from '@/components/ui/Card';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { Heatmap } from '@/components/heatmap/Heatmap';
import { useSettingsStore } from '@/stores/settingsStore';
import { useHabitStore } from '@/stores/habitStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS } from '@/styles/theme';
import { calculateStreak, calculateBestStreak, formatDate } from '@/lib/utils';
import { Habit, HabitEntry } from '@/types';

export default function HabitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);

  const habitsAll = useHabitStore(s => s.habits);
  const deleteHabit = useHabitStore(s => s.deleteHabit);
  const archiveHabit = useHabitStore(s => s.archiveHabit);
  const getHabitEntries = useHabitStore(s => s.getHabitEntries);
  const getHabitCompletionDates = useHabitStore(s => s.getHabitCompletionDates);

  const [entries, setEntries] = useState<HabitEntry[]>([]);
  const [completionDates, setCompletionDates] = useState<string[]>([]);
  const habit = habitsAll.find(h => h.id === id);

  useEffect(() => {
    if (id) {
      loadEntries();
    }
  }, [id]);

  const loadEntries = async () => {
    if (!id) return;
    const e = await getHabitEntries(id);
    setEntries(e);
    const dates = await getHabitCompletionDates(id);
    setCompletionDates(dates);
  };

  if (!habit) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Habit not found</Text>
      </View>
    );
  }

  const currentStreak = calculateStreak(completionDates);
  const bestStreak = calculateBestStreak(completionDates);
  const totalCompletions = completionDates.length;
  const completionRate = entries.length > 0
    ? Math.round((completionDates.length / Math.max(entries.length, 1)) * 100)
    : 0;

  // Build heatmap data
  const heatmapData: Record<string, { completed: number; total: number }> = {};
  for (const date of completionDates) {
    heatmapData[date] = { completed: 1, total: 1 };
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete Habit',
      `Are you sure you want to delete "${habit.title}"? This will also delete all tracking data.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            await deleteHabit(habit.id);
            router.back();
          },
        },
      ]
    );
  };

  const handleArchive = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await archiveHabit(habit.id);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerActions}>
          <Pressable onPress={handleArchive} hitSlop={12} style={styles.headerBtn}>
            <Ionicons name="archive-outline" size={22} color={colors.textSecondary} />
          </Pressable>
          <Pressable onPress={handleDelete} hitSlop={12} style={styles.headerBtn}>
            <Ionicons name="trash-outline" size={22} color={colors.error} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Habit Header */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
          style={styles.habitHeader}
        >
          <View style={[styles.bigEmoji, { backgroundColor: `${habit.color}15` }]}>
            <Text style={{ fontSize: 40 }}>{habit.emoji}</Text>
          </View>
          <Text style={[styles.habitTitle, { color: colors.text }]}>{habit.title}</Text>
          <Text style={[styles.habitMeta, { color: colors.textSecondary }]}>
            {habit.type === 'simple' ? 'Simple habit' : `Goal: ${habit.goal} ${habit.unit}`}
            {' • '}
            {habit.frequency} • Created {formatDate(habit.createdAt)}
          </Text>
        </MotiView>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={[styles.statValue, { color: accent.primary }]}>{currentStreak}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Current</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statEmoji}>⭐</Text>
            <Text style={[styles.statValue, { color: accent.primary }]}>{bestStreak}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Best</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statEmoji}>📊</Text>
            <Text style={[styles.statValue, { color: accent.primary }]}>{completionRate}%</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Rate</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statEmoji}>✅</Text>
            <Text style={[styles.statValue, { color: accent.primary }]}>{totalCompletions}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total</Text>
          </Card>
        </View>

        {/* Heatmap */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Activity</Text>
          <Heatmap data={heatmapData} />
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Entries</Text>
          {entries.slice(0, 10).map((entry, i) => (
            <View
              key={entry.id}
              style={[styles.entryRow, { borderBottomColor: colors.border }]}
            >
              <View style={styles.entryLeft}>
                <Ionicons
                  name={entry.completed ? 'checkmark-circle' : 'ellipse-outline'}
                  size={20}
                  color={entry.completed ? habit.color : colors.textTertiary}
                />
                <Text style={[styles.entryDate, { color: colors.text }]}>
                  {formatDate(entry.date, 'EEE, MMM d')}
                </Text>
              </View>
              {habit.type !== 'simple' && (
                <Text style={[styles.entryValue, { color: colors.textSecondary }]}>
                  {entry.value}/{habit.goal} {habit.unit}
                </Text>
              )}
            </View>
          ))}
          {entries.length === 0 && (
            <Text style={[styles.noData, { color: colors.textTertiary }]}>
              No entries yet. Start tracking today!
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  headerActions: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
  headerBtn: {
    padding: 4,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  habitHeader: {
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
  },
  bigEmoji: {
    width: 80,
    height: 80,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.base,
  },
  habitTitle: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE['2xl'],
    textAlign: 'center',
  },
  habitMeta: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  statEmoji: { fontSize: 20, marginBottom: 4 },
  statValue: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.lg,
  },
  statLabel: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: 10,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.md,
  },
  entryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
  },
  entryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  entryDate: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.base,
  },
  entryValue: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.sm,
  },
  noData: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.base,
    textAlign: 'center',
    paddingVertical: SPACING['2xl'],
  },
  errorText: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.lg,
    textAlign: 'center',
    marginTop: 100,
  },
});
