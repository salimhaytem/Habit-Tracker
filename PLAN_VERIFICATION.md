# Plan de Vérification — Habit Tracker Mobile App

**Date**: 10 mai 2026  
**Statut**: 🔍 En révision  
**Reviewer**: Claude

---

## 1️⃣ VÉRIFICATION TECHNIQUE

### ✅ Choix de Stack — APPROUVÉS
| Composant | Décision | Justification | Risque |
|-----------|----------|---------------|--------|
| React Native + Expo | ✅ Solide | Managed workflow, cross-platform | Bas |
| TypeScript | ✅ Excellent | Type safety, DX, maintenabilité | Bas |
| SQLite + Drizzle ORM | ✅ Bon | Offline-first, type-safe, migrations | **Moyen** |
| Zustand | ✅ Parfait | Léger, performant, persisted via MMKV | Bas |
| Reanimated + Moti | ✅ Premium | UI-thread, déclaratif, performant | Bas |
| Custom SVG Heatmap | ⚠️ Faisable | Contrôle complet vs complexité | **Moyen** |

### 🟡 Risques Identifiés

#### **RISQUE 1: Expo Go vs Dev Build (SQLite)**
- **Problème**: SQLite requiert une dev build (`eas build` ou `expo run:android`)
- **Impact**: Expo Go ne supportera pas les opérations DB
- **Mitigation**: Confirmer le setup emulateur/device avant de commencer
- **Action**: **Q1 — Demander confirmation appareil de test**

#### **RISQUE 2: Performance Heatmap (Grosse données)**
- **Problème**: 365 jours × 52 semaines SVG = potentiellement ~1900+ éléments rendus
- **Impact**: Scroll laggy si data mal optimisée
- **Mitigation**: 
  - Virtualiser ou lazy-load heatmap si nécessaire
  - Grouper par mois si les données deviennent trop lourdes
- **Action**: Tester avec 1 année de données synthétiques

#### **RISQUE 3: Drizzle Migrations sur SQLite Mobile**
- **Problème**: Drizzle Kit génère migrations SQL, nécessite runner custom
- **Impact**: Setup initial peut être complexe
- **Mitigation**: Utiliser `expo-sqlite/next` qui supporte async/await
- **Action**: Tester migration sur émulateur avant prod

#### **RISQUE 4: Locale + i18n**
- **Problème**: Pas de mention de traduction (app actuellement en anglais)
- **Impact**: Si multi-langue souhaitée, nécessite refactor
- **Action**: **Q4 — Clarifier stratégie i18n**

### 🟢 Points Forts

| Point | Bénéfice |
|-------|----------|
| **Scope MVP bien délimité** | Pas de feature-creep, Phase 2+ claires |
| **Structure DDD** | Séparation concerns (db, hooks, stores, components) |
| **Dark mode par défaut** | Design premium, aligné HabitBox vision |
| **Offline-first** | UX fiable, pas de dépendance réseau |
| **Type safety top-to-bottom** | TypeScript partout = moins de bugs runtime |
| **Design tokens centralisés** | Thèmes faciles à itérer |
| **Test plan fourni** | Vérification manuelle claire |

---

## 2️⃣ CLARIFICATIONS CRITIQUES REQUISES

### **❓ Q1: Appareil de Test (CRITIQUE)**

**Options**:
```
A) Android Emulator sur machine locale
   ✅ Pros: Gratuit, local, rapide
   ❌ Cons: Peut être lent, nécessite config
   
B) Physical Android device + USB
   ✅ Pros: Performance réelle, haptics testables
   ❌ Cons: Nécessite appareil, driver USB
   
C) EAS Build → phone
   ✅ Pros: Compilé sur cloud, pas de dépendances locales
   ❌ Cons: Plus lent, nécessite compte EAS
```

**Recommandation**: Émulateur local pour dev, EAS pour QA finale  
**Action requise**: Confirmer votre setup

---

### **❓ Q2: Illustrations Onboarding**

**Options**:
```
A) Icons + Emoji (Actuellement en plan)
   ✅ Pros: Rapide, cohérent avec app
   ❌ Cons: Moins visuel, moins premium
   
B) AI-generated illustrations (via Anthropic API)
   ✅ Pros: Premium look, unique
   ❌ Cons: Temps gen, peut nécessiter tweaks
   
C) Illustration assets (externe)
   ✅ Pros: Polished, professionnel
   ❌ Cons: Coût, droits d'auteur
```

**Recommandation pour MVP**: Option A (icons/emoji) → Option B en Phase 2  
**Action requise**: Confirmer votre préférence

---

### **❓ Q3: Motivational Quotes**

**Options**:
```
A) Hardcoded (~50 quotes)
   ✅ Pros: Aucune dépendance réseau, offline
   ❌ Cons: Limité, pas de variété
   
B) API (Quotable.io, ZenQuotes, etc.)
   ✅ Pros: Variété, peut être mis en cache
   ❌ Cons: Offline fail, latence réseau
   
C) Hybride (cache local + refresh async)
   ✅ Pros: Meilleur des deux mondes
   ❌ Cons: Plus complexe
```

**Recommandation pour MVP**: Option A hardcoded + Phase 2 API  
**Action requise**: Confirmer choix

---

### **❓ Q4: Stratégie Linguistique (IMPORTANT)**

**Options**:
```
A) Anglais uniquement
   ✅ Pros: Aucune dépendance i18n, rapide
   ❌ Cons: Limitant géographiquement
   
B) Français uniquement  
   ✅ Pros: Aligné avec votre profil
   ❌ Cons: Marché limité
   
C) i18n multi-langue (FR/EN + autres)
   ✅ Pros: Scalable, professionnel
   ❌ Cons: Effort +30% timeline, dépendance i18next
```

**Recommandation pour MVP**: Option B (Français) ou A (Anglais), i18n en Phase 2+  
**Action requise**: Clarifier public cible

---

## 3️⃣ RECOMMANDATIONS ADDITIONNELLES

### 🔧 **Avant de Commencer**

- [ ] **Vérifier versions Expo**:
  ```bash
  npx expo --version
  # Cible: 55+
  ```

- [ ] **Vérifier setup TypeScript**:
  ```bash
  npx tsc --version
  # Cible: 5.0+
  ```

- [ ] **Tester DB locale**:
  ```bash
  npx expo install expo-sqlite
  # Ensuite: npx expo run:android
  ```

### 📦 **Dépendances Critiques à Vérifier**

```json
{
  "expo": "^55.0.0",
  "react-native": "^0.76.0",
  "react-native-reanimated": "^3.0.0",
  "drizzle-orm": "^0.30.0",
  "drizzle-kit": "^0.20.0",
  "zustand": "^4.4.0",
  "moti": "^0.29.0",
  "date-fns": "^3.0.0"
}
```

### 🎨 **Design Decisions à Confirmer**

1. **Couleur accent par défaut**: Purple (#8B5CF6) ← Bon choix, confirmer?
2. **Taille heatmap**: 52×7 (1 an) ← Correct, peut scroller horizontalement
3. **Locale temps**: UTC ou user timezone? → **Recommandation**: User TZ
4. **Format date**: YYYY-MM-DD pour DB ← Standard, bon

### 🚀 **Optimisations Phase 2**

- [ ] Cloud sync (via Supabase/Firebase)
- [ ] Notifications push (expo-notifications)
- [ ] Widgets (iOS WidgetKit, Android widgets)
- [ ] Export PDF rapport
- [ ] Social sharing (achievements)
- [ ] AI recommendations (based on patterns)

---

## 4️⃣ CHECKLIST PRÉ-LANCEMENT

### Phase Setup
- [ ] Dépendances installées
- [ ] Base de données créée et testée
- [ ] Stores Zustand initialisés
- [ ] Theme system opérationnel

### Phase Core Features
- [ ] CRUD habits (Create, Read, Update, Delete)
- [ ] Toggle daily completion
- [ ] Streak calculation correct
- [ ] Data persiste entre sessions

### Phase UI/UX  
- [ ] Tous écrans rendus (5 main screens)
- [ ] Navigation tab bar fonctionnelle
- [ ] Animations fluides (30 FPS+)
- [ ] Haptic feedback testé

### Phase Polish
- [ ] Theme switch fonctionne
- [ ] Dark mode by default
- [ ] Onboarding flows
- [ ] Error boundaries

### Phase Testing
- [ ] Test data synthétique (1 année)
- [ ] Perf test (streaks larges)
- [ ] Cross-platform test (iOS + Android)
- [ ] Persistence test (kill app, relaunch)

---

## 5️⃣ RÉPONSES AUX QUESTIONS OUVERTES

### 📋 Questions à Vous Poser:

**1. Quel est votre niveau de confort avec:**
   - [ ] React Native?
   - [ ] SQLite/ORMs?
   - [ ] Expo tooling?
   - [ ] Animations complexes?

**2. Quel est votre objectif principal:**
   - [ ] Portfolio/apprentissage?
   - [ ] App personnelle pour vous?
   - [ ] Commercialisation future?

**3. Timeline réaliste:**
   - [ ] 6 jours (selon plan)?
   - [ ] Plus (perfectionnisme)?
   - [ ] Moins (MVP ultra-light)?

**4. Quelle est votre audience:**
   - [ ] Vous-même seulement?
   - [ ] Amis/famille?
   - [ ] Public large?

---

## 6️⃣ SUMMARY FINAL

| Aspect | Status | Confiance | Action |
|--------|--------|-----------|--------|
| **Stack technique** | ✅ Solide | 95% | Valider Q1 (appareil) |
| **Architecture** | ✅ Bonne | 90% | Minor tweaks possibles |
| **Design system** | ✅ Complet | 85% | Valider Q2 (illustrations) |
| **Scope MVP** | ✅ Réaliste | 90% | 6j timeline ok |
| **Offline-first** | ✅ Planifié | 95% | SQLite setup critique |
| **Performance** | ⚠️ À tester | 70% | Heatmap SVG à benchmark |

### 🎯 **Verdict**: **APPROUVÉ AVEC CONDITIONS**

✅ **Lancer le projet si vous répondez à:**
1. ✋ Q1: Confirmer appareil de test
2. ✋ Q4: Confirmer langue (EN ou FR)
3. ✋ Q2: Confirmer illustrations (icons vs AI)
4. ✋ Q3: Confirmer quotes (hardcoded vs API)

Après validation → **Commencer implémentation Day 1**

---

## Prochaines Étapes

1. **Répondre aux 4 questions critiques** ← 👈 **PRIORITÉ**
2. Configurer emulateur Android / physical device
3. Initialiser repo Expo
4. Installer dépendances + tester build
5. Commencer Phase 1 (Setup & Foundation)

