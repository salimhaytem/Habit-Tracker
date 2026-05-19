// ============================================================
// BUTTON — Primary action button with gradient and animations
// ============================================================

import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useSettingsStore } from '@/stores/settingsStore';
import { FONT_FAMILY, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '@/styles/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  fullWidth?: boolean;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  style,
  fullWidth = false,
}: ButtonProps) {
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);

  const handlePress = () => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  const sizeStyles = {
    sm: { paddingVertical: SPACING.sm, paddingHorizontal: SPACING.base, fontSize: FONT_SIZE.sm },
    md: { paddingVertical: SPACING.md, paddingHorizontal: SPACING.xl, fontSize: FONT_SIZE.base },
    lg: { paddingVertical: SPACING.base, paddingHorizontal: SPACING['2xl'], fontSize: FONT_SIZE.md },
  };

  const s = sizeStyles[size];

  if (variant === 'primary') {
    return (
      <Pressable
        onPress={handlePress}
        disabled={disabled || loading}
        style={({ pressed }) => [
          pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
          disabled && { opacity: 0.5 },
          fullWidth && { width: '100%' },
          style,
        ]}
      >
        <LinearGradient
          colors={[accent.primary, accent.light]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.base,
            { paddingVertical: s.paddingVertical, paddingHorizontal: s.paddingHorizontal },
            SHADOWS.md,
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              {icon}
              <Text style={[styles.text, { fontSize: s.fontSize, color: '#FFFFFF' }]}>
                {title}
              </Text>
            </>
          )}
        </LinearGradient>
      </Pressable>
    );
  }

  const variantStyles = {
    secondary: {
      bg: colors.surfaceElevated,
      textColor: colors.text,
      borderColor: colors.border,
    },
    ghost: {
      bg: 'transparent',
      textColor: accent.primary,
      borderColor: 'transparent',
    },
    danger: {
      bg: 'rgba(239, 68, 68, 0.1)',
      textColor: colors.error,
      borderColor: 'rgba(239, 68, 68, 0.2)',
    },
  };

  const vs = variantStyles[variant];

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: vs.bg,
          borderColor: vs.borderColor,
          borderWidth: 1,
          paddingVertical: s.paddingVertical,
          paddingHorizontal: s.paddingHorizontal,
        },
        pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
        disabled && { opacity: 0.5 },
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={vs.textColor} size="small" />
      ) : (
        <>
          {icon}
          <Text style={[styles.text, { fontSize: s.fontSize, color: vs.textColor }]}>
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  text: {
    fontFamily: FONT_FAMILY.semiBold,
  },
});
