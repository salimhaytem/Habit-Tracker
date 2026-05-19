// ============================================================
// SETTINGS SCREEN — Theme, accent color, export/import
// ============================================================

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Alert, Share, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import { Card } from '@/components/ui/Card';
import { useSettingsStore } from '@/stores/settingsStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS, ACCENT_COLORS, THEME_COLORS } from '@/styles/theme';
import { ThemeMode, AccentColor } from '@/types';
import { db } from '@/db/client';
import { habits, habitEntries } from '@/db/schema';

export default function SettingsScreen() {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);
  const theme = useSettingsStore(s => s.theme);
  const accentColor = useSettingsStore(s => s.accentColor);
  const setTheme = useSettingsStore(s => s.setTheme);
  const setAccentColor = useSettingsStore(s => s.setAccentColor);

  const themes: { key: ThemeMode; label: string; icon: string }[] = [
    { key: 'light', label: 'Light', icon: '☀️' },
    { key: 'dark', label: 'Dark', icon: '🌙' },
    { key: 'amoled', label: 'AMOLED', icon: '⚫' },
  ];

  const accentColors: { key: AccentColor; label: string }[] = [
    { key: 'purple', label: 'Purple' },
    { key: 'blue', label: 'Blue' },
    { key: 'emerald', label: 'Emerald' },
    { key: 'orange', label: 'Orange' },
    { key: 'pink', label: 'Pink' },
  ];

  const handleExportJSON = async () => {
    try {
      const allHabits = await db.select().from(habits);
      const allEntries = await db.select().from(habitEntries);

      const exportData = {
        version: '1.0.0',
        exportedAt: new Date().toISOString(),
        habits: allHabits,
        entries: allEntries,
      };

      const json = JSON.stringify(exportData, null, 2);

      await Share.share({
        message: json,
        title: 'HabitTracker Export',
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      Alert.alert('Export Failed', 'Unable to export data. Please try again.');
    }
  };

  const handleExportCSV = async () => {
    try {
      const allHabits = await db.select().from(habits);
      const allEntries = await db.select().from(habitEntries);

      let csv = 'Date,Habit,Emoji,Type,Value,Goal,Completed\n';
      for (const entry of allEntries) {
        const habit = allHabits.find(h => h.id === entry.habitId);
        if (habit) {
          csv += `${entry.date},"${habit.title}",${habit.emoji},${habit.type},${entry.value},${habit.goal},${entry.completed}\n`;
        }
      }

      await Share.share({
        message: csv,
        title: 'HabitTracker CSV Export',
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      Alert.alert('Export Failed', 'Unable to export data. Please try again.');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
        </View>

        {/* Theme */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>THEME</Text>
        <View style={styles.themeGrid}>
          {themes.map(t => (
            <Pressable
              key={t.key}
              onPress={() => {
                Haptics.selectionAsync();
                setTheme(t.key);
              }}
              style={[
                styles.themeCard,
                {
                  backgroundColor: theme === t.key ? `${accent.primary}15` : colors.surface,
                  borderColor: theme === t.key ? accent.primary : colors.border,
                },
              ]}
            >
              <Text style={styles.themeIcon}>{t.icon}</Text>
              <Text
                style={[
                  styles.themeLabel,
                  { color: theme === t.key ? accent.primary : colors.text },
                ]}
              >
                {t.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Accent Color */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>ACCENT COLOR</Text>
        <View style={styles.accentGrid}>
          {accentColors.map(ac => (
            <Pressable
              key={ac.key}
              onPress={() => {
                Haptics.selectionAsync();
                setAccentColor(ac.key);
              }}
              style={styles.accentItem}
            >
              <View
                style={[
                  styles.accentCircle,
                  {
                    backgroundColor: ACCENT_COLORS[ac.key].primary,
                    borderWidth: accentColor === ac.key ? 3 : 0,
                    borderColor: colors.text,
                    transform: [{ scale: accentColor === ac.key ? 1.2 : 1 }],
                  },
                ]}
              />
              <Text
                style={[
                  styles.accentLabel,
                  { color: accentColor === ac.key ? ACCENT_COLORS[ac.key].primary : colors.textSecondary },
                ]}
              >
                {ac.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Data */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>DATA</Text>
        <Card padding={0}>
          <SettingsRow
            icon="download-outline"
            label="Export as JSON"
            onPress={handleExportJSON}
            colors={colors}
          />
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
          <SettingsRow
            icon="document-text-outline"
            label="Export as CSV"
            onPress={handleExportCSV}
            colors={colors}
          />
        </Card>

        {/* About */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>ABOUT</Text>
        <Card padding={0}>
          <SettingsRow icon="information-circle-outline" label="Version 1.0.0" colors={colors} />
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
          <SettingsRow icon="shield-checkmark-outline" label="Privacy — All data stored locally" colors={colors} />
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
          <SettingsRow icon="heart-outline" label="Made with ❤️" colors={colors} />
        </Card>
      </ScrollView>
    </View>
  );
}

function SettingsRow({
  icon, label, onPress, colors
}: {
  icon: string;
  label: string;
  onPress?: () => void;
  colors: any;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.settingsRow,
        pressed && onPress && { backgroundColor: colors.surfacePressed },
      ]}
    >
      <Ionicons name={icon as any} size={20} color={colors.textSecondary} />
      <Text style={[styles.settingsRowLabel, { color: colors.text }]}>{label}</Text>
      {onPress && (
        <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 120,
  },
  header: {
    paddingBottom: SPACING.xl,
  },
  title: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE['2xl'],
  },
  sectionLabel: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.xs,
    letterSpacing: 1,
    marginBottom: SPACING.md,
    marginTop: SPACING.xl,
  },
  themeGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  themeCard: {
    flex: 1,
    alignItems: 'center',
    padding: SPACING.base,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  themeIcon: { fontSize: 24, marginBottom: SPACING.xs },
  themeLabel: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: FONT_SIZE.sm,
  },
  accentGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  accentItem: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  accentCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  accentLabel: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.xs,
  },
  separator: {
    height: 1,
    marginLeft: 52,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.base,
  },
  settingsRowLabel: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.base,
    flex: 1,
  },
});
