# Setup Guide — Habit Tracker Development Environment

**Configuration finalisée**: 10 mai 2026

---

## 📋 Vos Décisions Finales

| Décision | Valeur | Impact |
|----------|--------|--------|
| **Langue UI** | 🇬🇧 Anglais | Pas de i18n Phase 1, + lisibilité intl |
| **Illustrations** | 🤖 AI-generated | Premium look, timeline +1-2h |
| **Citations** | ❌ Pas de MVP | Repousser Phase 2, simplifie scope |
| **Appareil Test** | ⏳ À Déterminer | **→ Guide ci-dessous** |

---

## 🤔 Choisir Votre Appareil de Test

### 🟢 RECOMMANDATION POUR VOUS

Basé sur votre situation:

```
✅ OPTION A: Android Emulator Local (RECOMMANDÉ pour débuter)

Pourquoi?
- Gratuit, aucun coût additionnel
- Setup 10-15 min sur Windows
- Idéal pour tester DB + UI d'abord
- Performances suffisantes pour MVP

Setup:
1. Android Studio (gratuit): https://developer.android.com/studio
2. Créer AVD (Android Virtual Device) — Pixel 5, Android 14
3. Lancer l'émulateur: npx expo run:android
4. Tester SQLite + interactions UI

Limitation:
- Haptic feedback simulé (pas d'expérience réelle)
- Performance ~70% d'un device physique
```

```
✅ OPTION B: Physical Android Device (Après MVP)

Quand l'utiliser:
- Après MVP stable (Day 5-6)
- Pour QA finale (haptics, performance réelle)
- Tests utilisateur
- Demande: USB cable, drivers installés

Avantage:
- Haptic feedback réel
- Performance vraie
- Tester batterie/thermique
```

---

## 📦 RECOMMANDATION FINALE: Approche Hybride

### **Phase 1-4 (Days 1-5): Android Emulator Local**
- Développement rapide
- Itérations UI/DB sans friction
- Tests unitaires

### **Phase 5 (Day 5-6): Physical Device (Optional)**
- QA finale si vous avez un Android device
- Sinon: accepter limitations émulateur

---

## 🚀 Setup Détaillé — Android Emulator Local

### **Prérequis**
- Windows 10+ ou macOS ou Linux
- 8GB RAM (minimum 6GB pour émulateur + IDE)
- 10GB disque libre
- Java Development Kit (JDK 11+)

### **Étape 1: Installer Android Studio**

```bash
# Télécharger: https://developer.android.com/studio
# Lancer l'installateur, suivre defaults

# Post-install, vérifier:
android --version
emulator --version
```

### **Étape 2: Créer un Android Virtual Device (AVD)**

```bash
# Lancer AVD Manager via Android Studio
# Menu: Tools → Device Manager

# Ou via CLI:
sdkmanager "system-images;android-34;google_apis;x86_64"
avdmanager create avd -n "Pixel5_Android34" \
  -k "system-images;android-34;google_apis;x86_64" \
  -d "pixel_5"
```

### **Étape 3: Lancer l'Émulateur**

```bash
# Via Android Studio: Device Manager → Play
# Ou CLI:
emulator -avd Pixel5_Android34 &

# Attendre ~30 sec pour boot complet
```

### **Étape 4: Tester avec Expo**

```bash
# Créer projet Expo (Day 1):
npx create-expo-app@latest HabitTracker
cd HabitTracker

# Installer dépendances essentielles:
npm install expo-sqlite drizzle-orm zustand react-native-reanimated moti

# Lancer sur émulateur:
npx expo run:android

# ✅ Si success: "Launching on Pixel5_Android34"
# ✅ App devrait s'ouvrir sur émulateur
```

---

## 🔍 Troubleshooting Emulator

| Problème | Solution |
|----------|----------|
| **"adb not found"** | Vérifier PATH Android SDK; redémarrer shell |
| **"Emulator too slow"** | KVM activé sur Linux; Hyper-V sur Windows |
| **"SQLite crash"** | `npx expo run:android` pas `expo start` (Go ne supporte pas SQLite) |
| **"Build hangs"** | Attendre ~2 min; métro compiler; pas normal? Kill + retry |

---

## 💾 Setup Local Database (Critical pour SQLite)

### **IMPORTANT: Expo Go vs Dev Build**

```
❌ Expo Go app (sur Play Store)
   → SQLite ne fonctionne PAS
   → Bon pour UI seulement

✅ npx expo run:android (Development Build)
   → SQLite FONCTIONNE
   → C'est ce qu'on veut pour MVP
```

**Action**: Toujours utiliser `expo run:android` pour dev, jamais `expo start` + Expo Go

---

## 📊 Timeline Révisé avec Setup

| Jour | Tâche | Temps |
|-----|-------|-------|
| **Day 0** | Setup emulateur + dépendances | **2-3h** |
| **Day 1** | Project init, theme, DB schema | 4h |
| **Day 2-3** | Core screens (Home, Create, Detail) | 8h |
| **Day 3-4** | Heatmap + Analytics | 6h |
| **Day 4-5** | Animations + Onboarding + AI illustrations | 6h |
| **Day 5-6** | Polish + Testing + Fixes | 4h |
| **TOTAL** | MVP Complet | **30-32 heures** |

---

## 🎨 AI-Generated Illustrations Setup

### **Workflow pour onboarding slides**

```typescript
// app/onboarding.tsx

const slides = [
  {
    title: "Track your daily habits",
    description: "Build powerful streaks and stay motivated",
    illustration: imageGeneration({
      prompt: "minimalist illustration of habit tracking app",
      style: "modern, dark mode, purple accent, 3D render",
      size: "800x600"
    })
  },
  // ... 2 more slides
];
```

**Timing**: 2-3 images × 30sec = ~2-3 min gen time per iteration

---

## 🔑 Key Decisions Document

Créé: **DECISION_LOG.md** (lire pour context)

```
✅ VALIDÉ:
- React Native + Expo 55
- TypeScript end-to-end
- SQLite + Drizzle (dev build)
- Zustand + MMKV persistence
- Dark mode par défaut
- Réanimated v3 pour animations
- Custom SVG heatmap

✋ À CONFIRMER:
- Android Emulator vs Physical device
  → Recommandation: Emulator local d'abord
  → Physical device pour QA finale (optional)

❌ REPOUSSÉ à Phase 2:
- Citations API (hardcoded unused for MVP)
- Notifications push
- Cloud sync
- Widgets
- i18n (anglais seulement)
- Social features
```

---

## ✅ Pre-Launch Checklist

### Setup Day (Day 0)

- [ ] Android Studio installé + SDK paths configurés
- [ ] Emulator AVD créé et bootable
- [ ] Node.js 18+ installé (`node -v`)
- [ ] Expo CLI latest (`npm install -g expo@latest`)
- [ ] TypeScript global optional (`npm install -g typescript`)
- [ ] VSCode + extensions React Native

### Day 1 Morning (Before Starting Code)

- [ ] Emulator running stable
- [ ] `npx create-expo-app@latest` test project
- [ ] `npm install expo-sqlite` test
- [ ] `npx expo run:android` → App launches
- [ ] Git repo initialized (optional but recommended)
- [ ] Folder structure ready (C:\Users\pc\Desktop\Habit Tracker)

---

## 📁 Workspace Structure

```
C:\Users\pc\Desktop\Habit Tracker/
├── app/                    # Expo Router screens (Day 1)
├── src/                    # Components + hooks + stores (Day 2+)
├── assets/                 # Fonts + images (Day 4)
├── package.json
├── tsconfig.json
├── app.json
├── drizzle.config.ts       # Drizzle ORM config
├── PLAN_VERIFICATION.md    # ✅ This document review
├── SETUP_GUIDE.md          # ✅ This guide
├── DECISION_LOG.md         # Decisions + why
└── ...
```

---

## 🎯 Your Next Steps

### **Immédiatement** (Today)

1. ✅ Read this guide
2. ✅ Read PLAN_VERIFICATION.md
3. ⏳ **Decide: Emulator now or physical device later?**
   - Recommend: Emulator now, device optional
   - Reply: "Emulator" or "Physical device" or "Both"

### **Tomorrow (Day 1)**

1. Install Android Studio (if Emulator chosen)
2. Create Expo project
3. Install dependencies
4. First run: `npx expo run:android`
5. Start coding (theme + DB schema)

---

## 📞 Support Resources

- **Expo Docs**: https://docs.expo.dev
- **React Native**: https://reactnative.dev
- **Drizzle**: https://orm.drizzle.team
- **Reanimated**: https://docs.swmansion.com/react-native-reanimated/
- **Android Emulator Guide**: https://developer.android.com/studio/run/emulator

---

## 🎬 Ready to Start?

**Confirmez votre approche:**

1. ✅ Language: **Anglais**
2. ✅ Illustrations: **AI-generated**
3. ✅ Citations: **Pas de MVP**
4. ⏳ Appareil: **Android Emulator (recommandé)** — Confirmez?

→ **Une fois confirmé, on lance Day 1 de l'implémentation!**

