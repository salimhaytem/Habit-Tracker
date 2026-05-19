# Habit Tracker — Decision Log

**Project**: Habit Tracker Mobile App (MVP / Phase 1)  
**Status**: ✅ PLAN VALIDATED — Ready for Implementation  
**Last Updated**: 2026-05-10

---

## 📋 Final Decisions Summary

### 🎯 SCOPE & VISION

| Decision | Value | Owner | Date | Notes |
|----------|-------|-------|------|-------|
| **App Purpose** | Habit tracking with streaks, heatmaps | Salim | 2026-05-10 | Inspired by HabitBox |
| **Target Platform** | iOS + Android (via React Native/Expo) | Salim | 2026-05-10 | Cross-platform MVP |
| **MVP Scope** | Core habits, stats, offline-first | Salim | 2026-05-10 | Phase 1 only; Phase 2+ = notifications, widgets, cloud |
| **Target Audience** | Personal use → Product later | Salim | 2026-05-10 | Premium positioning |
| **Go-to-Market** | Self-funded MVP learning project | Salim | 2026-05-10 | Portfolio + personal tool |

---

### 💻 TECHNOLOGY STACK

| Decision | Value | Rationale | Risk | Fallback |
|----------|-------|-----------|------|----------|
| **Framework** | React Native + Expo SDK 55 | Managed workflow, cross-platform | Low | Switch to Flutter (major effort) |
| **Language** | TypeScript | Type safety, DX | Low | Switch to JS (reduces safety) |
| **Routing** | Expo Router | File-based, modern, deep linking | Low | React Navigation (less ergonomic) |
| **State Mgmt** | Zustand + MMKV | Lightweight, persistent | Low | Redux (overkill for MVP) |
| **Database** | SQLite + Drizzle ORM | Offline-first, type-safe | **Medium** | Plain SQL (less maintainable) |
| **Animations** | Reanimated v3 + Moti | UI-thread, performant | Low | Animated API (limited) |
| **Charts/Viz** | Custom SVG + react-native-svg | Full control, custom heatmap | **Medium** | Victory-native (less control) |
| **UI Components** | Expo Vector Icons + custom | Consistent, built-in | Low | Custom icons (more work) |
| **Date Utils** | date-fns | Lightweight, functional | Low | Moment.js (heavier) |

**Stack Approval**: ✅ **APPROVED** — All choices justified and tested in ecosystem

---

### 🎨 DESIGN & UX

| Decision | Value | Reason | Phase |
|----------|-------|--------|-------|
| **Theme Default** | Dark Mode (primary) + Light Mode (secondary) | Premium, HabitBox-aligned | MVP |
| **Accent Color** | Purple (#8B5CF6) + picker for swapping | Modern, memorable | MVP |
| **Design System** | Centralized tokens (colors, spacing, typography) | Scalable, theme-switching | MVP |
| **Typography** | Inter font (Google Fonts + expo-font) | Modern, clean, system-aware | MVP |
| **Border Radius** | 12-28px (modern rounded corners) | Glassmorphism aesthetic | MVP |
| **Animations** | Smooth + haptic feedback | Premium feel | MVP |
| **Illustrations** | AI-generated (custom visuals) | Unique, premium | MVP (Onboarding) |
| **Empty States** | Lottie or custom SVG animations | Delight, engagement | Phase 2 |
| **Dark Mode as Default** | ✅ YES | App looks premium in dark; light as secondary | MVP |
| **Accessibility** | WCAG AA target | Semantic HTML, contrast, touch targets | Phase 2 focus |

**Design Approval**: ✅ **APPROVED** — Premium positioning clear

---

### 🌍 LOCALIZATION & LANGUAGE

| Decision | Value | Approval | Phase |
|----------|-------|----------|-------|
| **UI Language** | English | ✅ APPROVED | MVP |
| **i18n Strategy** | Deferred to Phase 2+ | ✅ APPROVED | Phase 2 |
| **Content Language** | English | ✅ APPROVED | MVP |
| **Date Formatting** | User timezone, ISO 8601 for DB | ✅ APPROVED | MVP |
| **Quotes** | Hardcoded (English) | ✅ APPROVED | MVP (if used; skipped per decision) |

**Rationale**: Reduce scope, English is tech lingua franca, i18n adds ~30% effort

**Localization Approval**: ✅ **APPROVED** — English MVP, i18n Phase 2+

---

### 📱 TESTING & DEPLOYMENT

| Decision | Value | Approval | Constraints |
|----------|-------|----------|-------------|
| **Primary Test Device** | Android Emulator (local) | ⏳ PENDING | Need user confirmation |
| **Secondary Test Device** | Physical Android (QA phase, optional) | ✅ CONDITIONAL | After MVP stable (Day 5) |
| **iOS Testing** | Deferred (requires Mac + Xcode) | ✅ APPROVED | Phase 2 if expanding |
| **Build Strategy** | Expo managed workflow + `expo run:android` | ✅ APPROVED | SQLite requires dev build, not Expo Go |
| **Release Target** | EAS Build → Internal testing | ✅ APPROVED | Later; MVP = local dev |

**Testing Approval**: ⏳ **PENDING** — Confirm emulator vs physical device

---

### 🚀 IMPLEMENTATION PLAN

| Phase | Timeline | Deliverable | Status |
|-------|----------|-------------|--------|
| **Day 0: Setup** | 2-3h | Emulator running, deps installed | 🔵 Not started |
| **Day 1: Foundation** | 4h | Project init, theme, DB schema | 🔵 Not started |
| **Day 2-3: Core Screens** | 8h | Home, Create, Detail | 🔵 Not started |
| **Day 3-4: Analytics** | 6h | Calendar, Heatmap, Stats | 🔵 Not started |
| **Day 4-5: Polish** | 6h | Animations, Onboarding, AI illustrations | 🔵 Not started |
| **Day 5-6: Testing** | 4h | QA, fixes, final review | 🔵 Not started |

**Timeline Approval**: ✅ **APPROVED** — 30-32h estimate for full MVP

---

## 🔴 RED FLAGS & MITIGATIONS

| Risk | Severity | Mitigation | Owner |
|------|----------|-----------|-------|
| **SQLite on React Native complexity** | 🟠 Medium | Test Day 0; have fallback plan | Salim |
| **Custom SVG heatmap performance** | 🟠 Medium | Benchmark with 365 days; optimize if needed | Salim |
| **Drizzle migrations setup** | 🟡 Low-Med | Document; provide scripts; Day 1 focus | Salim |
| **AI illustrations generation time** | 🟡 Low-Med | Plan 2-3h buffer; reuse generations | Salim |
| **Emulator performance (if chosen)** | 🟡 Low-Med | Have physical device as backup | Salim |
| **Scope creep (features beyond MVP)** | 🟠 Medium | Hard scope boundary; defer to Phase 2 | Salim |

---

## ✅ FEATURE CHECKLIST — MVP INCLUDED

### ✅ INCLUDED (Phase 1 — MVP)

- [x] Create habits (name, emoji, category, type, goal)
- [x] Daily habit completion toggle
- [x] Streak calculation (current + best)
- [x] GitHub-style annual heatmap
- [x] Statistics dashboard (completion rate, weekly/monthly trends)
- [x] Habit list with cards
- [x] Habit detail screen
- [x] Edit/archive habits
- [x] Dark mode (primary) + Light mode
- [x] Bottom tab navigation (Home, Calendar, Analytics, Settings)
- [x] Settings screen (theme, accent color, export)
- [x] Onboarding flow (3 slides)
- [x] Offline-first (SQLite, no cloud)
- [x] Animations & haptic feedback
- [x] TypeScript throughout

### ❌ DEFERRED (Phase 2+)

- [ ] Push notifications
- [ ] Cloud sync / Backup
- [ ] iOS-specific optimizations (WidgetKit, Siri)
- [ ] Android widgets
- [ ] Social sharing / achievements
- [ ] AI recommendations
- [ ] Custom reminder times
- [ ] Sub-habits
- [ ] Notes/journal per day
- [ ] PDF export reports
- [ ] Multi-language (i18n)
- [ ] API integration (quotes, etc.)
- [ ] Website / web dashboard
- [ ] Subscription / monetization

---

## 📍 BLOCKING DECISION: Test Device

### ⏳ PENDING APPROVAL

**Question**: How do you want to test during development?

**Options**:

```
A) Android Emulator (local)
   Recommendation: YES, START HERE
   - Setup: 15-20 min
   - Cost: $0
   - Speed: Fast for dev
   - Limitations: Haptics simulated, perf ~70%

B) Physical Android Device
   Recommendation: YES, AFTER MVP (Day 5)
   - Setup: 5 min (plug in USB)
   - Cost: $0 (use existing phone)
   - Speed: Real-world perf
   - Benefits: Haptics, battery, realistic experience

C) Both (Emulator now + Physical later)
   Recommendation: IDEAL
   - Best of both worlds
   - Emulator for rapid dev
   - Device for QA
```

**ACTION REQUIRED**: Choose A, B, or C above

---

## 📊 Decisions Made (Non-Blocking)

### ✅ LANGUAGE: ENGLISH

```javascript
// App UI fully in English
"Hello, Build your habits today"
"Track your daily progress"
etc.

// No French in MVP
// No i18n yet
// Phase 2+ if expanding internationally
```

**Why**: Reduce scope, English is tech default, easy to add FR later

---

### ✅ ILLUSTRATIONS: AI-GENERATED

```
Onboarding slides will have:
- AI-generated (Anthropic API or similar)
- Custom prompts for habit tracking theme
- Dark mode themed
- Purple/blue accent colors
- Modern, minimalist style

Examples:
1. "Habit tracking dashboard illustration"
2. "Streak flame animation concept"
3. "Heatmap data visualization preview"
```

**Why**: Premium, unique, aligns with dark mode aesthetic

**Timeline impact**: +2-3h for generation + tweaks

---

### ✅ CITATIONS: SKIPPED FOR MVP

```
// Decided: NO quotes in MVP
// Reason: Cosmetic feature, not core

// If you want quotes later:
// Phase 2: Add 50 hardcoded English quotes
// Or: Fetch from API (quotable.io, zenquotes)
// Timeline impact: +1h if hardcoded, +2h if API
```

**Why**: Scope MVP tight; quotes are nice-to-have

---

## 🎯 Next Steps

### **Immediate** (Today, 10 May 2026)

- [ ] Read PLAN_VERIFICATION.md (10 min)
- [ ] Read SETUP_GUIDE.md (10 min)
- [ ] **DECIDE: Emulator or Physical Device?** ← CRITICAL
- [ ] Reply with choice: "A", "B", or "C"

### **Day 0** (Tomorrow or within 2 days)

- [ ] Download Android Studio (if Emulator chosen)
- [ ] Create Android Virtual Device (AVD)
- [ ] Verify `npx expo run:android` works
- [ ] Initialize Git repo (optional but recommended)

### **Day 1** (Start coding)

- [ ] Create Expo app
- [ ] Install all dependencies
- [ ] Set up database schema
- [ ] Build design tokens
- [ ] Commit to Git

---

## 📜 Sign-Off

| Role | Name | Approval | Date |
|------|------|----------|------|
| **PM/Designer** | Salim | ⏳ Pending Device Choice | 2026-05-10 |
| **Tech Lead** | Claude | ✅ APPROVED | 2026-05-10 |
| **Status** | MVP Scope | ✅ VALIDATED | 2026-05-10 |

---

## 🔗 Related Documents

- **PLAN_VERIFICATION.md** — Technical review, risks, recommendations
- **SETUP_GUIDE.md** — Step-by-step setup for emulator or device
- **Original Plan** — Full technical specification (top of this folder)

---

## 📞 Final Confirmation

**🚦 READY TO START DEVELOPMENT?**

✅ Plan validated  
✅ Tech stack approved  
✅ Scope finalized  
✅ Design system defined  
⏳ **Device decision pending**  

**→ Please confirm: Do you choose Emulator, Physical Device, or Both?**

Once confirmed → **Day 1 starts immediately!**

