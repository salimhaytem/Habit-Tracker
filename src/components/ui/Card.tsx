// ============================================================
// CARD — Glassmorphism card container
// ============================================================

import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSettingsStore } from '@/stores/settingsStore';
import { RADIUS, SHADOWS, SPACING } from '@/styles/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  padding?: number;
  gradient?: boolean;
}

export function Card({ children, style, onPress, padding = SPACING.base, gradient = true }: CardProps) {
  const colors = useSettingsStore(s => s.colors);

  const content = gradient ? (
    <LinearGradient
      colors={[colors.cardGradientStart, colors.cardGradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          padding,
        },
        style,
      ]}
    >
      {children}
    </LinearGradient>
  ) : (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          padding,
        },
        style,
      ]}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          pressed && { opacity: 0.9, transform: [{ scale: 0.985 }] },
        ]}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    ...SHADOWS.sm,
  },
});
