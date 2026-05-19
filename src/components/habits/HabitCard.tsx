// ============================================================
// HABIT CARD — Individual habit row with check/counter/goal
// ============================================================

import React, { useCallback } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSettingsStore } from '@/stores/settingsStore';
import { useHabitStore } from '@/stores/habitStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS, SHADOWS } from '@/styles/theme';
import { HabitWithEntry } from '@/types';

interface HabitCardProps {
  habit: HabitWithEntry;
  index: number;
  streak?: number;
}

export function HabitCard({ habit, index, streak = 0 }: HabitCardProps) {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);
  const toggleHabit = useHabitStore(s => s.toggleHabit);
  const incrementCounter = useHabitStore(s => s.incrementCounter);
  const decrementCounter = useHabitStore(s => s.decrementCounter);
  const router = useRouter();

  const isCompleted = habit.todayEntry?.completed ?? false;
  const currentValue = habit.todayEntry?.value ?? 0;

  const handleCheck = useCallback(async () => {
    if (habit.type === 'simple') {
      Haptics.impactAsync(
        isCompleted
          ? Haptics.ImpactFeedbackStyle.Light
          : Haptics.ImpactFeedbackStyle.Medium
      );
      await toggleHabit(habit.id);
    } else if (habit.type === 'counter') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await incrementCounter(habit.id);
    } else {
      // Goal type — navigate to detail for input
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      if (!isCompleted) {
        await incrementCounter(habit.id);
      } else {
        await toggleHabit(habit.id);
      }
    }
  }, [habit.id, habit.type, isCompleted]);

  const handleDecrement = useCallback(async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await decrementCounter(habit.id);
  }, [habit.id]);

  const handlePress = useCallback(() => {
    router.push(`/habit/${habit.id}`);
  }, [habit.id]);

  const progress = habit.type !== 'simple' && habit.goal > 0
    ? Math.min(currentValue / habit.goal, 1)
    : isCompleted ? 1 : 0;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 400, delay: index * 80 }}
    >
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: isCompleted
              ? `${habit.color}30`
              : colors.border,
          },
          pressed && { transform: [{ scale: 0.98 }], opacity: 0.9 },
        ]}
      >
        {/* Progress bar background */}
        {habit.type !== 'simple' && (
          <View
            style={[
              styles.progressBar,
              {
                backgroundColor: `${habit.color}15`,
                width: `${progress * 100}%`,
              },
            ]}
          />
        )}

        {/* Left: Emoji */}
        <View style={[styles.emojiContainer, { backgroundColor: `${habit.color}15` }]}>
          <Text style={styles.emoji}>{habit.emoji}</Text>
        </View>

        {/* Center: Title + details */}
        <View style={styles.content}>
          <Text
            style={[
              styles.title,
              { color: isCompleted ? colors.textSecondary : colors.text },
              isCompleted && styles.titleCompleted,
            ]}
            numberOfLines={1}
          >
            {habit.title}
          </Text>

          <View style={styles.meta}>
            {streak > 0 && (
              <View style={styles.streakBadge}>
                <Text style={styles.streakIcon}>🔥</Text>
                <Text style={[styles.streakText, { color: colors.textSecondary }]}>
                  {streak}
                </Text>
              </View>
            )}

            {habit.type !== 'simple' && (
              <Text style={[styles.progressText, { color: colors.textTertiary }]}>
                {currentValue}/{habit.goal} {habit.unit}
              </Text>
            )}
          </View>
        </View>

        {/* Right: Action button */}
        {habit.type === 'simple' ? (
          <Pressable onPress={handleCheck} style={styles.checkArea} hitSlop={12}>
            <MotiView
              animate={{
                scale: isCompleted ? 1 : 0.95,
                backgroundColor: isCompleted ? habit.color : 'transparent',
                borderColor: isCompleted ? habit.color : colors.textTertiary,
              }}
              transition={{ type: 'timing', duration: 250 }}
              style={[styles.checkBox]}
            >
              {isCompleted && (
                <Ionicons name="checkmark" size={16} color="#fff" />
              )}
            </MotiView>
          </Pressable>
        ) : (
          <View style={styles.counterContainer}>
            {habit.type === 'counter' && currentValue > 0 && (
              <Pressable onPress={handleDecrement} hitSlop={8} style={styles.counterBtn}>
                <Ionicons name="remove" size={18} color={colors.textSecondary} />
              </Pressable>
            )}
            <Pressable onPress={handleCheck} hitSlop={8} style={styles.counterBtn}>
              <View
                style={[
                  styles.addBtn,
                  {
                    backgroundColor: isCompleted ? habit.color : `${habit.color}20`,
                  },
                ]}
              >
                <Ionicons
                  name={isCompleted ? 'checkmark' : 'add'}
                  size={18}
                  color={isCompleted ? '#fff' : habit.color}
                />
              </View>
            </Pressable>
          </View>
        )}
      </Pressable>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    padding: SPACING.base,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  progressBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: RADIUS.xl,
  },
  emojiContainer: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 22,
  },
  content: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  title: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.base,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: SPACING.sm,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  streakIcon: {
    fontSize: 12,
  },
  streakText: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.xs,
  },
  progressText: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.xs,
  },
  checkArea: {
    padding: SPACING.sm,
  },
  checkBox: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.sm,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  counterBtn: {
    padding: 4,
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
