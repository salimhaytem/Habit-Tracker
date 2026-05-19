// ============================================================
// ONBOARDING SCREEN — 3 animated slides + Get Started
// ============================================================

import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions, FlatList, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useSettingsStore } from '@/stores/settingsStore';
import { FONT_FAMILY, FONT_SIZE, SPACING, RADIUS, SHADOWS } from '@/styles/theme';

import { Image } from 'expo-image';
import { Asset } from 'expo-asset';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface Slide {
  image: any;
  title: string;
  description: string;
}

const slides: Slide[] = [
  {
    image: require('../assets/images/onboarding_track.png'),
    title: 'Track Your Habits',
    description: 'Create simple, goal-based, or counter habits.\nCheck them off daily and build consistency.',
  },
  {
    image: require('../assets/images/onboarding_streak.png'),
    title: 'Build Powerful Streaks',
    description: 'Stay motivated with streak tracking.\nThe longer your streak, the stronger your habits.',
  },
  {
    image: require('../assets/images/onboarding_heatmap.png'),
    title: 'Visualize Your Progress',
    description: 'See your consistency with GitHub-style heatmaps\nand detailed analytics.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = useSettingsStore(s => s.colors);
  const accent = useSettingsStore(s => s.accent);
  const completeOnboarding = useSettingsStore(s => s.completeOnboarding);

  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      handleGetStarted();
    }
  };

  const handleGetStarted = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    completeOnboarding();
    router.replace('/(tabs)');
  };

  const handleSkip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    handleGetStarted();
  };

  const renderSlide = ({ item, index }: { item: Slide; index: number }) => (
    <View style={[styles.slide, { width: SCREEN_WIDTH }]}>
      <MotiView
        from={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', delay: 200 }}
        style={styles.imageContainer}
      >
        <Image
          source={item.image}
          style={styles.slideImage}
          contentFit="cover"
        />
      </MotiView>

      <MotiView
        from={{ translateY: 20, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        transition={{ type: 'timing', duration: 500, delay: 300 }}
      >
        <Text style={[styles.slideTitle, { color: colors.text }]}>
          {item.title}
        </Text>
      </MotiView>

      <MotiView
        from={{ translateY: 20, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        transition={{ type: 'timing', duration: 500, delay: 450 }}
      >
        <Text style={[styles.slideDescription, { color: colors.textSecondary }]}>
          {item.description}
        </Text>
      </MotiView>
    </View>
  );

  const isLastSlide = currentIndex === slides.length - 1;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Skip button */}
      {!isLastSlide && (
        <Pressable onPress={handleSkip} style={styles.skipButton}>
          <Text style={[styles.skipText, { color: colors.textSecondary }]}>Skip</Text>
        </Pressable>
      )}

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        keyExtractor={(_, i) => i.toString()}
      />

      {/* Bottom section */}
      <View style={styles.bottomSection}>
        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <MotiView
              key={i}
              animate={{
                width: i === currentIndex ? 24 : 8,
                backgroundColor: i === currentIndex ? accent.primary : colors.textTertiary,
              }}
              transition={{ type: 'timing', duration: 300 }}
              style={styles.dot}
            />
          ))}
        </View>

        {/* Button */}
        <Pressable
          onPress={handleNext}
          style={({ pressed }) => [pressed && { transform: [{ scale: 0.96 }] }]}
        >
          <LinearGradient
            colors={[accent.primary, accent.light]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.button, SHADOWS.md]}
          >
            <Text style={styles.buttonText}>
              {isLastSlide ? 'Get Started' : 'Continue'}
            </Text>
            {!isLastSlide && (
              <Text style={styles.buttonArrow}>→</Text>
            )}
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    right: SPACING.lg,
    zIndex: 10,
    padding: SPACING.sm,
  },
  skipText: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: FONT_SIZE.base,
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING['2xl'],
  },
  imageContainer: {
    marginBottom: SPACING['3xl'],
    width: SCREEN_WIDTH * 0.7,
    height: SCREEN_WIDTH * 0.7,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.lg,
  },
  slideImage: {
    width: '100%',
    height: '100%',
    borderRadius: 36,
  },
  slideTitle: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE['3xl'],
    textAlign: 'center',
    marginBottom: SPACING.base,
  },
  slideDescription: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
    lineHeight: 26,
  },
  bottomSection: {
    paddingHorizontal: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? 50 : 30,
    gap: SPACING['2xl'],
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.base + 2,
    borderRadius: RADIUS.lg,
  },
  buttonText: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.md,
    color: '#fff',
  },
  buttonArrow: {
    fontSize: FONT_SIZE.md,
    color: '#fff',
  },
});
