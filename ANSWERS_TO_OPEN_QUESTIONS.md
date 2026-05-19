# Réponses aux Questions Ouvertes — Habit Tracker

**Date**: 11 mai 2026  
**Clarified by**: Salim (via AskUserQuestion widget)  
**Status**: ✅ ALL QUESTIONS ANSWERED

---

## ❓ Q1: Testing Device

**Original Question**:  
> Do you have an Android emulator set up, or will you be testing on a physical device? This determines if we need to configure EAS Build or can use `npx expo run:android` locally.

### 📋 Your Answer
**OPTION C: Both (Emulator now + Device later)**

```
Emulator: Days 1-4 (Development)
├─ Android Studio local AVD
├─ Rapid iteration on UI/DB
├─ `npx expo run:android` locally
└─ No network dependency

Device: Day 5 (Optional QA)
├─ Physical Android phone
├─ Test real-world performance
├─ Haptic feedback testing
└─ Final user experience validation
```

### 💡 Why This Choice?

| Aspect | Benefit |
|--------|---------|
| **Speed** | Emulator fast enough for dev loop |
| **Cost** | $0 (both free) |
| **Flexibility** | Switch device later without refactoring |
| **Best Practices** | Industry standard: emulator + device QA |
| **No EAS needed** | Local `npx expo run:android` sufficient |

### ⚙️ Implementation

**Day 0 (Setup)**:
```bash
# Install Android Studio
# Create AVD (Pixel 5, Android 14)
# Verify: adb devices

emulator -avd HabitTracker_AVD &
```

**Days 1-5 (Development)**:
```bash
npx expo run:android
# Runs on emulator automatically
```

**Day 5 (Optional)**:
```bash
# Connect physical device via USB
adb devices  # Should see device
npx expo run:android
# Installs on physical device instead
```

### ✅ Approved
- ✅ Approach: Hybrid (Emulator first, Device optional)
- ✅ Build method: `npx expo run:android` (dev build, supports SQLite)
- ✅ No EAS Build needed for MVP
- ✅ Timeline impact: +2-3h for Day 0 setup

---

## ❓ Q2: Onboarding Illustrations

**Original Question**:  
> Should I generate custom illustrations for the onboarding slides using the image generation tool, or should we use emoji/icon-based designs?

### 📋 Your Answer
**AI-GENERATED via Anthropic API**

```
Choice: ✅ Custom AI illustrations
├─ Premium appearance
├─ Unique to your app
├─ Aligned with dark mode aesthetic
└─ Modern, professional look
```

### 💡 Why This Choice?

| Option | You Chose | Why |
|--------|-----------|-----|
| **Icons/Emoji** | ❌ No | Too simple, less premium |
| **AI-Generated** | ✅ YES | Premium, unique, on-brand |
| **Custom Assets** | Not needed | Would require designer time |
| **Lottie Animations** | Not needed | Static AI images sufficient |

### 📐 Specifications

**Slide 1**: "Track your daily habits"
```
Prompt: "Minimalist illustration of a habit tracking dashboard with 
purple accent colors, dark mode background, modern 3D render style, 
showing a calendar with checkmarks and progress"

Style: Modern, flat, dark mode optimized
Colors: Dark background (#0A0A0F), purple accent (#8B5CF6)
Size: 800x600px
Format: PNG transparent background
```

**Slide 2**: "Build powerful streaks"
```
Prompt: "Illustration of a flame streak animation, 
showing progression from 1-100 days, purple and orange colors, 
3D modern render, dark mode"

Style: Dynamic, motivating, flame/fire theme
Size: 800x600px
```

**Slide 3**: "Visualize your progress"
```
Prompt: "GitHub-style heatmap grid visualization illustration, 
dark mode, purple and blue color palette, 3D modern render"

Style: Data visualization, technical, beautiful
Size: 800x600px
```

### ⏱️ Timeline Impact
```
Generation: 2-3 min (via API)
Tweaks/refinement: 30-45 min
Integration: 30 min
Total: ~2 hours (included in Day 4-5 Polish)
```

### 📁 Implementation

**Day 4 morning** (before other animations):
```typescript
// app/onboarding.tsx

const generateIllustrations = async () => {
  const prompts = [
    "Minimalist habit tracking dashboard illustration...",
    "Flame streak animation illustration...",
    "GitHub-style heatmap visualization...",
  ];
  
  for (const prompt of prompts) {
    const image = await generateImage({
      prompt,
      size: "800x600",
      style: "modern, dark mode, 3D render"
    });
    // Save and use in slides
  }
};
```

**Onboarding Flow**:
```
Slide 1 (2s)
├─ Title: "Track your daily habits"
├─ AI illustration (slide 1)
└─ Animated entrance

Slide 2 (2s)
├─ Title: "Build powerful streaks"
├─ AI illustration (slide 2)
└─ Flame animation overlay

Slide 3 (2s)
├─ Title: "Visualize your progress"
├─ AI illustration (slide 3)
└─ Heatmap animation

CTA Button: "Get Started"
```

### ✅ Approved
- ✅ Approach: AI-generated via Anthropic
- ✅ 3 unique illustrations (slides 1-3)
- ✅ Dark mode optimized
- ✅ Timeline: +2h (Day 4 morning)
- ✅ Budget: $0 (using your Anthropic credits)

---

## ❓ Q3: Motivational Quotes

**Original Question**:  
> Should quotes be hardcoded (a curated set of ~50 quotes), or would you prefer fetching them from an API?

### 📋 Your Answer
**SKIP FOR MVP — Deferred to Phase 2+**

```
Decision: ❌ NO QUOTES IN MVP
Reason: Cosmetic feature, not core functionality
Phase 2: Can add later if desired
```

### 💡 Why This Choice?

| Option | Status | Rationale |
|--------|--------|-----------|
| **Hardcoded (50 quotes)** | ❌ Skipped | Low priority, distracts from core |
| **API (Quotable.io, etc)** | ❌ Skipped | Network dependency, overkill |
| **Hybrid (cache + refresh)** | ❌ Skipped | Added complexity |
| **None (MVP)** | ✅ CHOSEN | Focus on core features |

### 🎯 Scope Rationale

**Core MVP Features** (14):
1. ✅ Create habits
2. ✅ Complete habits daily
3. ✅ Streak calculation
4. ✅ Heatmap visualization
5. ✅ Statistics dashboard
6. ✅ Edit/Delete habits
7. ✅ Dark mode
8. ✅ Theme switching
9. ✅ Habit list
10. ✅ Habit detail
11. ✅ Settings
12. ✅ Onboarding flow
13. ✅ Offline storage
14. ✅ Animations + haptics

**Nice-to-have** (Phase 2+):
- [ ] Motivational quotes
- [ ] Push notifications
- [ ] Cloud sync
- [ ] Widgets
- [ ] Social features
- [ ] AI recommendations

### 📅 Future Addition (Phase 2)

If you want quotes in the future, implementation is straightforward:

**Option A: Hardcoded** (~30 min)
```typescript
const quotes = [
  "The secret of getting ahead is getting started. — Mark Twain",
  "Success is the sum of small efforts repeated day in and day out.",
  // ... 48 more quotes
];

export const getRandomQuote = () => 
  quotes[Math.floor(Math.random() * quotes.length)];
```

**Option B: API** (~1-2h)
```typescript
// Fetch from quotable.io or zenquotes.io
const getQuote = async () => {
  const response = await fetch('https://api.quotable.io/random');
  return response.data.content;
};
```

### ✅ Approved
- ✅ Decision: **SKIP MVP**
- ✅ Reason: Low priority, cosmetic
- ✅ Phase 2: Easy to add later
- ✅ Timeline impact: **-1h** (saves time)

---

## ❓ Q4: Language

**Original Question**:  
> The spec is in French. Should the app UI be in French, English, or support both (i18n)?

### 📋 Your Answer
**ENGLISH ONLY (MVP) — i18n Phase 2+**

```
Decision: 🇬🇧 ENGLISH UI ONLY
Scope: MVP Phase 1
i18n: Deferred to Phase 2+
```

### 💡 Why This Choice?

| Option | Status | Timeline Impact |
|--------|--------|-----------------|
| **French only** | ❌ Not chosen | Market limited, tech uncommon |
| **English only** | ✅ CHOSEN | Standard, international, easy to expand |
| **Bilingual (EN+FR) MVP** | ❌ Not chosen | +20% timeline (not worth MVP) |
| **i18n ready structure** | ✅ YES | Plan for easy Phase 2 addition |

### 🌍 Localization Strategy

**MVP (Phase 1)**:
```typescript
// src/lib/strings.ts
export const strings = {
  // Onboarding
  onboarding: {
    slide1Title: "Track your daily habits",
    slide1Desc: "Build powerful streaks and stay motivated",
    slide2Title: "Build powerful streaks",
    // ... etc
  },
  // Home screen
  home: {
    greeting: "Hello, {{name}}! 👋",
    dailyProgress: "Daily Progress",
    completedToday: "{{count}} of {{total}} completed",
    // ... etc
  },
  // Settings
  settings: {
    theme: "Theme",
    language: "Language (Phase 2+)",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    // ... etc
  },
};
```

**Usage in components**:
```typescript
import { strings } from '@/lib/strings';

export function HomeScreen() {
  return (
    <View>
      <Text>{strings.home.greeting}</Text>
      <Text>{strings.home.completedToday}</Text>
    </View>
  );
}
```

### Phase 2: Add French + i18n

```typescript
// Phase 2: Use i18next or react-i18next
import i18n from 'i18next';

i18n.init({
  language: 'en', // Default
  resources: {
    en: { translation: englishStrings },
    fr: { translation: frenchStrings },
    // ... more languages
  },
});

// In components:
const { t } = useTranslation();
<Text>{t('home.greeting')}</Text>
```

### ✅ Approved
- ✅ MVP Language: **ENGLISH**
- ✅ Reasoning: International standard, reduce scope
- ✅ Structure: Strings centralized (easy i18n later)
- ✅ Phase 2: French + i18n support planned
- ✅ Timeline impact: **-2h** (saves localization work)

---

## 📊 Summary Table — All Questions Answered

| Question | Your Answer | Impact | Status |
|----------|-------------|--------|--------|
| **Q1: Testing Device** | Emulator + Device (hybrid) | +2-3h setup | ✅ Approved |
| **Q2: Illustrations** | AI-generated (premium) | +2h Day 4 | ✅ Approved |
| **Q3: Quotes** | Skip MVP (Phase 2+) | **-1h saved** | ✅ Approved |
| **Q4: Language** | English only (MVP) | **-2h saved** | ✅ Approved |
| | | **Total MVP: 30-32h** | ✅ Realistic |

---

## 🎯 Final Timeline (Updated)

| Phase | Duration | Decisions Applied |
|-------|----------|-------------------|
| **Day 0: Setup** | 2-3h | Q1: Emulator + AVD setup |
| **Day 1: Foundation** | 4h | Q4: English strings file |
| **Day 2-3: Core UI** | 8h | Q4: All UI in English |
| **Day 3-4: Analytics** | 6h | Q4: English labels |
| **Day 4-5: Polish** | 6h | Q2: AI illustrations (2h) + Q3 skipped (-1h) |
| **Day 5-6: Testing** | 4h | Q1: Emulator QA + optional device |
| | | |
| **TOTAL** | **30-32h** | ✅ All decisions integrated |

---

## ✅ FINAL CONFIRMATION

All 4 open questions now have **definitive answers**:

- ✅ **Q1**: Emulator now, Device optional later (Hybrid approach)
- ✅ **Q2**: AI-generated illustrations (premium, unique)
- ✅ **Q3**: No quotes MVP (cosmetic, Phase 2+)
- ✅ **Q4**: English UI only (international, i18n Phase 2+)

**You are cleared to proceed with development.**

---

## 🚀 Next Steps

1. ✅ Read this document (clarifications finales)
2. ✅ Review LAUNCH_CHECKLIST.md (exact commands)
3. ✅ Start Day 0 (Android Studio + AVD setup)
4. ✅ Begin Day 1 (Project init + foundations)

**Status**: 🟢 **READY TO LAUNCH**

