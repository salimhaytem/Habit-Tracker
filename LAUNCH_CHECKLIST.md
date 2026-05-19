# 🚀 Habit Tracker — Launch Checklist

**Status**: ✅ **APPROVED FOR LAUNCH**  
**Start Date**: 11 May 2026  
**Estimated Duration**: 30-32 hours over 6 days  

---

## 📋 FINAL APPROVALS

| Item | Status | Notes |
|------|--------|-------|
| **Technical Plan** | ✅ APPROVED | All tech validated |
| **Design System** | ✅ APPROVED | Dark mode primary, purple accent |
| **Scope (MVP)** | ✅ APPROVED | 14 features included, Phase 2+ deferred |
| **Language** | ✅ APPROVED | English only for MVP |
| **Illustrations** | ✅ APPROVED | AI-generated onboarding slides |
| **Testing Strategy** | ✅ APPROVED | Emulator (Days 1-4) + Device (Day 5) |
| **Team Ready** | ✅ APPROVED | Salim + Claude (agentic support) |

**🎬 YOU ARE CLEARED TO LAUNCH**

---

## 📋 PRE-LAUNCH CHECKLIST (Day 0)

### Workspace Setup
- [ ] Folder created: `C:\Users\pc\Desktop\Habit Tracker` ← **Already done**
- [ ] Git repo initialized (optional):
  ```bash
  cd "C:\Users\pc\Desktop\Habit Tracker"
  git init
  echo "node_modules/" > .gitignore
  ```

### System Requirements Verified
- [ ] Windows 10+ or macOS or Linux
- [ ] 8GB+ RAM available
- [ ] 10GB+ disk space free
- [ ] USB 3.0 port available (for physical device later)

### Software Installation (if not already done)
- [ ] Node.js 18+ installed (`node -v` → v18.x.x)
- [ ] npm 9+ installed (`npm -v` → v9.x.x)
- [ ] Android Studio downloaded (if Emulator chosen)
  - Download: https://developer.android.com/studio
  - Install time: ~10 min
  - SDK setup time: ~20 min

### Android Studio Post-Install
- [ ] JDK 11+ available
- [ ] SDK Platform Android 14+ installed
- [ ] Emulator system image installed (x86_64 recommended)
- [ ] AVD (Android Virtual Device) created:
  ```bash
  # Via Android Studio GUI: Tools → Device Manager → Create Device
  # Or CLI:
  sdkmanager "system-images;android-34;google_apis;x86_64"
  avdmanager create avd -n "HabitTracker_AVD" \
    -k "system-images;android-34;google_apis;x86_64" \
    -d "pixel_5"
  ```

### Emulator Test
- [ ] Emulator boots successfully:
  ```bash
  emulator -avd HabitTracker_AVD &
  # Wait 30-45 seconds for full boot
  ```
- [ ] Emulator shows home screen
- [ ] Emulator device visible via adb:
  ```bash
  adb devices
  # Should show: HabitTracker_AVD ... device
  ```

---

## 🎯 DAY 1 EXECUTION PLAN

### Hour 0-1: Project Initialization

```bash
# Step 1: Create Expo project
npx create-expo-app@latest HabitTracker --template
cd HabitTracker

# Step 2: Verify folder structure
ls -la
# Should show: app/, package.json, tsconfig.json, etc.

# Step 3: Initialize TypeScript (if needed)
npx tsc --init

# Step 4: Git commit
git add .
git commit -m "chore: initial expo setup"
```

### Hour 1-2: Install Dependencies

```bash
# Database + ORM
npm install expo-sqlite drizzle-orm drizzle-kit --save

# State Management
npm install zustand react-native-mmkv --save

# Animations
npm install react-native-reanimated moti --save

# UI & Icons
npm install @expo/vector-icons expo-font expo-haptics expo-linear-gradient react-native-svg --save

# Navigation (extras)
npm install @react-navigation/bottom-tabs react-native-tab-view --save

# Utilities
npm install date-fns uuid --save
npm install -D @types/react-native

# Verification
npm list
# Should show all deps installed successfully
```

### Hour 2-3: Setup Drizzle ORM Config

Create `drizzle.config.ts` in project root:

```typescript
import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schema.ts',
  out: './src/db/migrations',
  driver: 'expo',
} satisfies Config;
```

Create `src/db/schema.ts`:

```typescript
import { sqliteTable, text, integer, sql } from 'drizzle-orm/sqlite-core';

export const habits = sqliteTable('habits', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  emoji: text('emoji').default('✅'),
  color: text('color').default('#8B5CF6'),
  category: text('category').default('general'),
  type: text('type').default('simple'),
  goal: integer('goal').default(1),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
});

export const habitEntries = sqliteTable('habit_entries', {
  id: text('id').primaryKey(),
  habitId: text('habit_id').references(() => habits.id, { onDelete: 'cascade' }),
  date: text('date').notNull(),
  value: integer('value').default(1),
  completed: integer('completed', { mode: 'boolean' }).default(false),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
});
```

Generate migrations:

```bash
npx drizzle-kit generate:sqlite
# Creates: src/db/migrations/meta/, 0000_*.sql
```

### Hour 3-4: Setup Design System

Create `src/styles/theme.ts`:

```typescript
export const darkTheme = {
  // Core colors
  background: '#0A0A0F',
  surface: '#14141F',
  surfaceElevated: '#1E1E2E',
  text: '#F0F0F5',
  textSecondary: '#8888A0',
  
  // Brand
  accent: '#8B5CF6',      // Purple
  accentGlow: 'rgba(139, 92, 246, 0.15)',
  
  // Status
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  
  // UI
  border: 'rgba(255,255,255,0.06)',
  
  // Heatmap intensity scale
  heatmap: ['#1A1A2E', '#3B1F6E', '#6D28D9', '#8B5CF6', '#A78BFA'],
} as const;

export const lightTheme = {
  background: '#FFFFFF',
  surface: '#F9F9FB',
  surfaceElevated: '#F0F0F5',
  text: '#0A0A0F',
  textSecondary: '#666677',
  accent: '#8B5CF6',
  accentGlow: 'rgba(139, 92, 246, 0.08)',
  success: '#059669',
  warning: '#D97706',
  error: '#DC2626',
  border: 'rgba(0,0,0,0.06)',
  heatmap: ['#E5E7EB', '#D1D5DB', '#9CA3AF', '#6366F1', '#4F46E5'],
} as const;

export type Theme = typeof darkTheme;
```

### Hour 4: First Test

```bash
# Start emulator (if not running)
emulator -avd HabitTracker_AVD &

# Run on emulator
npx expo run:android

# ✅ Expected: App opens on emulator with Expo splash screen
# If error: Check Android Studio, SDK paths, emulator status
```

**End of Day 1**:
- ✅ Project initialized
- ✅ Dependencies installed  
- ✅ Database schema + migrations ready
- ✅ Design system defined
- ✅ App running on emulator
- [ ] Git commit: `git commit -m "feat: project setup, db schema, theme"`

---

## 📅 DAY 2-3: CORE SCREENS

### Deliverables
- Home/Dashboard screen (`app/(tabs)/index.tsx`)
- Create Habit screen (`app/habit/create.tsx`)
- Habit Detail screen (`app/habit/[id].tsx`)
- Tab navigation setup (`app/(tabs)/_layout.tsx`)
- HabitCard component
- HabitForm component

### Timeline
- Day 2 morning: Layout + navigation setup (2h)
- Day 2 afternoon: Home screen + HabitCard (3h)
- Day 3 morning: Create/Edit screens (3h)
- Day 3 afternoon: Detail screen + polish (2h)

---

## 📅 DAY 3-4: HEATMAP & ANALYTICS

### Deliverables
- Calendar screen with heatmap (`app/(tabs)/calendar.tsx`)
- Heatmap component (SVG-based)
- Analytics screen (`app/(tabs)/analytics.tsx`)
- Stats components (StreakCard, WeeklyChart, etc.)

### Timeline
- Day 3 evening: Heatmap SVG foundation (2h)
- Day 4 morning: Calendar screen + rendering (3h)
- Day 4 afternoon: Analytics + stats (3h)

---

## 📅 DAY 4-5: ANIMATIONS & POLISH

### Deliverables
- Moti animations on cards
- Check button animations + haptics
- Onboarding flow (3 slides)
- AI-generated illustrations
- Settings screen

### Timeline
- Day 4 evening: Animation setup (1h)
- Day 5 morning: AI illustrations generation (2h)
- Day 5 morning: Onboarding + animations (3h)
- Day 5 afternoon: Settings + polish (2h)

---

## 📅 DAY 5-6: TESTING & QA

### Manual Testing Checklist
- [ ] Create habit → verify saved to SQLite
- [ ] Complete habit today → streak increments
- [ ] Navigate all 4 tabs
- [ ] Switch theme (Dark/Light)
- [ ] Heatmap renders with data
- [ ] Stats calculate correctly
- [ ] Kill app + relaunch → data persists
- [ ] Haptic feedback works
- [ ] Animations smooth on emulator

### Device Testing (Optional, Day 5-6)
- [ ] Connect physical Android device via USB
- [ ] Install via: `adb install-multiple $(adb shell pm path com.habittracker | cut -d: -f2)`
- [ ] Or: Use `expo run:android --device`
- [ ] Test on real device (performance, haptics)

### Fixes & Final Polish
- [ ] Bug fixes from testing
- [ ] Performance optimization if needed
- [ ] Final visual polish
- [ ] Git final commit

---

## 🎯 SUCCESS CRITERIA

### ✅ MVP Fully Functional

```
Home Screen:
  ✅ Shows greeting + date
  ✅ Shows today's habits as cards
  ✅ Can tap check button → streak updates
  ✅ Haptic feedback fires
  ✅ Animations smooth

Calendar Screen:
  ✅ Annual heatmap renders (365 days)
  ✅ Color intensity = completion %
  ✅ Can scroll horizontally
  ✅ Tap day → detail modal

Analytics Screen:
  ✅ Streak card shows current + best
  ✅ Weekly bar chart renders
  ✅ Completion rate accurate
  ✅ Per-habit stats calculated

Create/Edit:
  ✅ Form validation works
  ✅ Data saved to SQLite
  ✅ Can edit + delete habits

Settings:
  ✅ Theme toggle (Dark/Light)
  ✅ Accent color picker
  ✅ Export data (JSON)

Onboarding:
  ✅ 3 animated slides
  ✅ AI-generated illustrations
  ✅ Skip/finish button works

Data:
  ✅ Persists between app kills
  ✅ No network dependency
  ✅ Performance: <500ms data loads
```

---

## 🎬 STARTING TODAY

### Right Now (11 May 2026, morning)

1. **Install Android Studio** (if not done)
   - Download: https://developer.android.com/studio
   - Install: Follow defaults
   - Setup AVD: Via Device Manager

2. **Verify System**
   ```bash
   node -v          # v18+
   npm -v           # v9+
   adb --version    # Android SDK
   emulator -list   # List AVDs
   ```

3. **Create Emulator AVD**
   ```bash
   sdkmanager "system-images;android-34;google_apis;x86_64"
   avdmanager create avd -n "HabitTracker_AVD" \
     -k "system-images;android-34;google_apis;x86_64" \
     -d "pixel_5"
   emulator -avd HabitTracker_AVD &
   ```

4. **First Project Creation** (~15 min)
   ```bash
   cd "C:\Users\pc\Desktop\Habit Tracker"
   npx create-expo-app@latest HabitTracker --template
   cd HabitTracker
   npm install expo-sqlite drizzle-orm zustand @expo/vector-icons expo-font
   npx expo run:android
   ```

5. **Confirm Success**
   - ✅ Emulator boots
   - ✅ App runs on emulator
   - ✅ You see Expo splash screen

### If You Get Stuck

Common issues + fixes in SETUP_GUIDE.md

**Estimated time to "Hello World" on emulator**: 30-45 minutes

---

## 📞 SUPPORT

**Questions during development?**

- Check SETUP_GUIDE.md (troubleshooting section)
- Check PLAN_VERIFICATION.md (technical details)
- Check DECISION_LOG.md (why we chose X)

**Major blocker?**

- Stop, document the issue
- We'll pivot strategy if needed
- No shame in asking for course correction

---

## 🏁 FINAL CONFIRMATION

**Ready to start Day 1?**

✅ Plan reviewed  
✅ Decisions made  
✅ Device strategy chosen (Emulator + Device)  
✅ All docs created  
✅ You have this checklist  

**→ CONFIRMED: 🎬 LAUNCH AUTHORIZED**

**First action**: Install Android Studio → Create AVD → First `npx expo run:android`

**Good luck! 🚀**

