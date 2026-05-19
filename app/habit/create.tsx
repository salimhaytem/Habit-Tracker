// ============================================================
// CREATE HABIT SCREEN — Full-featured habit creation form
// ============================================================

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, TextInput, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useSettingsStore } from '@/stores/settingsStore';
import { useHabitStore } from '@/stores/habitStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS, SHADOWS } from '@/styles/theme';
import { HABIT_CATEGORIES, HABIT_COLORS, HABIT_EMOJIS, DEFAULT_HABIT } from '@/lib/constants';
import { HabitType, HabitFrequency } from '@/types';

export default function CreateHabitScreen() {
  const router = useRouter();
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);
  const createHabit = useHabitStore(s => s.createHabit);

  const [title, setTitle] = useState('');
  const [emoji, setEmoji] = useState(DEFAULT_HABIT.emoji);
  const [color, setColor] = useState(DEFAULT_HABIT.color);
  const [category, setCategory] = useState(DEFAULT_HABIT.category);
  const [type, setType] = useState<HabitType>(DEFAULT_HABIT.type);
  const [goal, setGoal] = useState('1');
  const [unit, setUnit] = useState('');
  const [frequency, setFrequency] = useState<HabitFrequency>(DEFAULT_HABIT.frequency);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a name for your habit.');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    await createHabit({
      title: title.trim(),
      emoji,
      color,
      category,
      type,
      goal: parseInt(goal) || 1,
      unit: unit.trim(),
      frequency,
      frequencyDays: null,
      reminderTime: null,
    });

    router.back();
  };

  const habitTypes: { key: HabitType; label: string; description: string; icon: string }[] = [
    { key: 'simple', label: 'Simple', description: 'Check off once daily', icon: '✓' },
    { key: 'goal', label: 'Goal', description: 'Reach a numeric target', icon: '🎯' },
    { key: 'counter', label: 'Counter', description: 'Count up incrementally', icon: '🔢' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="close" size={28} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>New Habit</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Live Preview Card */}
        <MotiView
          from={{ opacity: 0, translateY: -10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
          style={[styles.previewCard, { backgroundColor: colors.surface, borderColor: `${color}30` }]}
        >
          <View style={[styles.previewEmoji, { backgroundColor: `${color}15` }]}>
            <Text style={{ fontSize: 28 }}>{emoji}</Text>
          </View>
          <Text style={[styles.previewTitle, { color: colors.text }]}>
            {title || 'Your Habit Name'}
          </Text>
          {type !== 'simple' && (
            <Text style={[styles.previewGoal, { color: colors.textSecondary }]}>
              Goal: {goal} {unit}
            </Text>
          )}
        </MotiView>

        {/* Title Input */}
        <Text style={[styles.label, { color: colors.textSecondary }]}>NAME</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
          placeholder="e.g., Read 30 minutes"
          placeholderTextColor={colors.textTertiary}
          value={title}
          onChangeText={setTitle}
          autoFocus
          maxLength={50}
        />

        {/* Emoji Picker */}
        <Text style={[styles.label, { color: colors.textSecondary }]}>EMOJI</Text>
        <Pressable
          onPress={() => setShowEmojiPicker(!showEmojiPicker)}
          style={[styles.emojiToggle, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <Text style={{ fontSize: 24 }}>{emoji}</Text>
          <Text style={[styles.emojiToggleText, { color: colors.textSecondary }]}>
            Tap to {showEmojiPicker ? 'hide' : 'choose'}
          </Text>
          <Ionicons
            name={showEmojiPicker ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={colors.textTertiary}
          />
        </Pressable>

        {showEmojiPicker && (
          <MotiView
            from={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            style={[styles.emojiGrid, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            {HABIT_EMOJIS.map(e => (
              <Pressable
                key={e}
                onPress={() => {
                  Haptics.selectionAsync();
                  setEmoji(e);
                  setShowEmojiPicker(false);
                }}
                style={[
                  styles.emojiItem,
                  emoji === e && { backgroundColor: `${accent.primary}20`, borderRadius: RADIUS.sm },
                ]}
              >
                <Text style={{ fontSize: 24 }}>{e}</Text>
              </Pressable>
            ))}
          </MotiView>
        )}

        {/* Color Picker */}
        <Text style={[styles.label, { color: colors.textSecondary }]}>COLOR</Text>
        <View style={styles.colorGrid}>
          {HABIT_COLORS.map(c => (
            <Pressable
              key={c}
              onPress={() => {
                Haptics.selectionAsync();
                setColor(c);
              }}
              style={[
                styles.colorItem,
                { backgroundColor: c },
                color === c && styles.colorSelected,
                color === c && { borderColor: colors.text },
              ]}
            />
          ))}
        </View>

        {/* Habit Type */}
        <Text style={[styles.label, { color: colors.textSecondary }]}>TYPE</Text>
        <View style={styles.typeGrid}>
          {habitTypes.map(t => (
            <Pressable
              key={t.key}
              onPress={() => {
                Haptics.selectionAsync();
                setType(t.key);
              }}
              style={[
                styles.typeCard,
                {
                  backgroundColor: type === t.key ? `${accent.primary}15` : colors.surface,
                  borderColor: type === t.key ? accent.primary : colors.border,
                },
              ]}
            >
              <Text style={styles.typeIcon}>{t.icon}</Text>
              <Text
                style={[
                  styles.typeLabel,
                  { color: type === t.key ? accent.primary : colors.text },
                ]}
              >
                {t.label}
              </Text>
              <Text style={[styles.typeDesc, { color: colors.textTertiary }]}>
                {t.description}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Goal (for goal/counter types) */}
        {type !== 'simple' && (
          <>
            <Text style={[styles.label, { color: colors.textSecondary }]}>GOAL</Text>
            <View style={styles.goalRow}>
              <TextInput
                style={[
                  styles.input,
                  styles.goalInput,
                  {
                    backgroundColor: colors.surface,
                    color: colors.text,
                    borderColor: colors.border,
                  },
                ]}
                value={goal}
                onChangeText={setGoal}
                keyboardType="number-pad"
                maxLength={6}
              />
              <TextInput
                style={[
                  styles.input,
                  styles.unitInput,
                  {
                    backgroundColor: colors.surface,
                    color: colors.text,
                    borderColor: colors.border,
                  },
                ]}
                placeholder="unit (e.g., pages, km)"
                placeholderTextColor={colors.textTertiary}
                value={unit}
                onChangeText={setUnit}
                maxLength={20}
              />
            </View>
          </>
        )}

        {/* Category */}
        <Text style={[styles.label, { color: colors.textSecondary }]}>CATEGORY</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {HABIT_CATEGORIES.map(cat => (
            <Pressable
              key={cat.id}
              onPress={() => {
                Haptics.selectionAsync();
                setCategory(cat.id);
              }}
              style={[
                styles.categoryChip,
                {
                  backgroundColor: category === cat.id ? `${cat.color}20` : colors.surface,
                  borderColor: category === cat.id ? cat.color : colors.border,
                },
              ]}
            >
              <Text style={{ fontSize: 16 }}>{cat.emoji}</Text>
              <Text
                style={[
                  styles.categoryLabel,
                  { color: category === cat.id ? cat.color : colors.textSecondary },
                ]}
              >
                {cat.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Create Button */}
        <Pressable
          onPress={handleCreate}
          disabled={!title.trim()}
          style={({ pressed }) => [
            pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
            !title.trim() && { opacity: 0.5 },
          ]}
        >
          <LinearGradient
            colors={[accent.primary, accent.light]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.createButton, SHADOWS.md]}
          >
            <Ionicons name="sparkles" size={20} color="#fff" />
            <Text style={styles.createButtonText}>Create Habit</Text>
          </LinearGradient>
        </Pressable>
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
    paddingBottom: SPACING.base,
  },
  headerTitle: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.lg,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 100,
  },
  previewCard: {
    alignItems: 'center',
    padding: SPACING.xl,
    borderRadius: RADIUS['2xl'],
    borderWidth: 1,
    marginBottom: SPACING['2xl'],
  },
  previewEmoji: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  previewTitle: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.lg,
  },
  previewGoal: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
  },
  label: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.xs,
    letterSpacing: 1,
    marginBottom: SPACING.sm,
    marginTop: SPACING.lg,
  },
  input: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.base,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.base,
  },
  emojiToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.base,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
  },
  emojiToggleText: {
    flex: 1,
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.base,
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginTop: SPACING.sm,
    gap: 4,
  },
  emojiItem: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  colorItem: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorSelected: {
    borderWidth: 3,
    transform: [{ scale: 1.15 }],
  },
  typeGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  typeCard: {
    flex: 1,
    alignItems: 'center',
    padding: SPACING.base,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  typeIcon: {
    fontSize: 24,
    marginBottom: SPACING.xs,
  },
  typeLabel: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.sm,
  },
  typeDesc: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
  },
  goalRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  goalInput: {
    width: 80,
    textAlign: 'center',
  },
  unitInput: {
    flex: 1,
  },
  categoryScroll: {
    gap: SPACING.sm,
    paddingRight: SPACING.lg,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  categoryLabel: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.sm,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.base,
    borderRadius: RADIUS.lg,
    marginTop: SPACING['2xl'],
  },
  createButtonText: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.md,
    color: '#fff',
  },
});
