// ============================================================
// HOME SCREEN — Dashboard with habits list
// ============================================================

import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, RefreshControl } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { HabitCard } from '@/components/habits/HabitCard';
import { useHabitStore } from '@/stores/habitStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { calculateStreak } from '@/lib/utils';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS, SHADOWS } from '@/styles/theme';

export default function HomeScreen() {
  const router = useRouter();
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);

  const loadHabits = useHabitStore(s => s.loadHabits);
  const loadTodayEntries = useHabitStore(s => s.loadTodayEntries);
  const getHabitsWithEntries = useHabitStore(s => s.getHabitsWithEntries);
  const getHabitCompletionDates = useHabitStore(s => s.getHabitCompletionDates);

  const [streaks, setStreaks] = useState<Record<string, number>>({});
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    await loadHabits();
    await loadTodayEntries();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  // Calculate streaks
  useEffect(() => {
    async function calcStreaks() {
      const habitsWithEntries = getHabitsWithEntries();
      const newStreaks: Record<string, number> = {};

      for (const habit of habitsWithEntries) {
        const dates = await getHabitCompletionDates(habit.id);
        newStreaks[habit.id] = calculateStreak(dates);
      }

      setStreaks(newStreaks);
    }
    calcStreaks();
  }, [useHabitStore.getState().todayEntries]);

  const habitsWithEntries = getHabitsWithEntries();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={accent.primary} />
        }
      >
        <DashboardHeader />

        {/* Section title */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Today's Habits
          </Text>
          <Text style={[styles.habitCount, { color: colors.textTertiary }]}>
            {habitsWithEntries.length} {habitsWithEntries.length === 1 ? 'habit' : 'habits'}
          </Text>
        </View>

        {/* Habit list */}
        <View style={styles.habitList}>
          {habitsWithEntries.length === 0 ? (
            <MotiView
              from={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'timing', duration: 400 }}
              style={[styles.emptyState, { borderColor: colors.border }]}
            >
              <Text style={styles.emptyEmoji}>✨</Text>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                Start Your Journey
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                Create your first habit and begin building{'\n'}consistency today!
              </Text>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push('/habit/create');
                }}
                style={[styles.emptyButton, { backgroundColor: accent.primary }]}
              >
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.emptyButtonText}>Create Habit</Text>
              </Pressable>
            </MotiView>
          ) : (
            habitsWithEntries.map((habit, index) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                index={index}
                streak={streaks[habit.id] || 0}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* FAB */}
      {habitsWithEntries.length > 0 && (
        <MotiView
          from={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', delay: 500 }}
          style={styles.fabContainer}
        >
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              router.push('/habit/create');
            }}
            style={({ pressed }) => [
              pressed && { transform: [{ scale: 0.92 }] },
            ]}
          >
            <LinearGradient
              colors={[accent.primary, accent.light]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.fab, SHADOWS.lg]}
            >
              <Ionicons name="add" size={28} color="#fff" />
            </LinearGradient>
          </Pressable>
        </MotiView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.base,
  },
  sectionTitle: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.md,
  },
  habitCount: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.sm,
  },
  habitList: {
    paddingHorizontal: SPACING.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING['3xl'],
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS['2xl'],
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: SPACING.base,
  },
  emptyTitle: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.xl,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.base,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.lg,
  },
  emptyButtonText: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.base,
    color: '#fff',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 90,
    right: SPACING.xl,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
