# AGENTS.md — Mindful Moments Agent Guidelines & Context

Welcome, Agent! This document provides comprehensive context on the **Mindful Moments** codebase, its architecture, data models, component patterns, and operational guidelines for sub-agents and automated coding workflows.

---

## 🎯 Workspace & Project Overview

**Mindful Moments** is a personal wellness, mood tracking, and workplace micro-break web application.
- **Repository Root**: `c:\Users\tanti\Documents\mindful-moments`
- **Application Purpose**: Helps users log daily emotional states (joyful, calm, focused, tired, anxious), record activity reflections, follow structured micro-break guides (breathing, stretching, posture), and track wellness progress over time.

---

## 🛠️ Technology Stack & Dependencies

| Technology | Role / Package | Notes |
| :--- | :--- | :--- |
| **Framework** | React `^19.0.1` | Functional components with React Hooks |
| **Build Tool & Server** | Vite `^6.2.3` | Local dev server running on port `3000` |
| **Language** | TypeScript `~5.8.2` | Strict typing (`tsc --noEmit` for linting) |
| **Styling** | Tailwind CSS `^4.1.14` | Integrated via `@tailwindcss/vite` |
| **Typography & Icons** | Google Fonts & Material Symbols | *Manrope*, *Inter*, *Material Symbols Outlined* loaded in `index.html` |
| **Icons & Animations** | `lucide-react`, `motion` | Motion animations for micro-interactions |
| **AI Integration** | `@google/genai` `^2.4.0` | Installed for AI feature extensions |

---

## 📁 Repository Layout & Key File Map

```
c:\Users\tanti\Documents\mindful-moments\
├── index.html                   # HTML template (dark mode default, font imports)
├── package.json                 # Project dependencies & scripts
├── tsconfig.json                # TypeScript config
├── vite.config.ts               # Vite configuration with Tailwind CSS plugin
└── src/
    ├── main.tsx                 # React entry point
    ├── App.tsx                  # Root state & view switcher (Mood, Refresh, Progress, Profile)
    ├── types.ts                 # Centralized TypeScript interfaces
    ├── data.ts                  # Static initial seed datasets (Moods, Refresh Activities)
    ├── index.css                # Global CSS directives
    ├── db/
    │   └── officeDb.ts          # Asynchronous persistence layer using localStorage
    └── components/
        ├── Header.tsx           # Application top bar with user greeting & avatar
        ├── BottomNav.tsx        # Mobile/tablet bottom tab navigation bar
        ├── MoodView.tsx         # Mood selector, intensity slider (1-5), reflection logger
        ├── RefreshView.tsx      # Guided micro-break activities grid & active timer modal
        ├── ProgressView.tsx     # Wellness analytics dashboard & session logs
        ├── ProfileView.tsx      # User profile editor, notification settings, database reset
        ├── Loader.tsx           # Initial loading state indicator
        └── ErrorView.tsx        # Database error boundary fallback view
```

---

## 💾 Data Architecture & Persistence Layer (`OfficeDB`)

All user data is managed asynchronously via [`OfficeDB`](file:///c:/Users/tanti/Documents/mindful-moments/src/db/officeDb.ts) which abstracts `localStorage` with simulated network latency:

### Data Schemas ([`types.ts`](file:///c:/Users/tanti/Documents/mindful-moments/src/types.ts))

- **`TabType`**: `'mood' | 'refresh' | 'progress' | 'profile'`
- **`MoodType`**: `'joyful' | 'calm' | 'focused' | 'tired' | 'anxious'`
- **`MoodEntry`**:
  ```ts
  interface MoodEntry {
    id: string;
    mood: MoodType;
    timestamp: string; // ISO String
    note?: string;
    intensity?: number; // 1-5
  }
  ```
- **`RefreshActivity`**:
  ```ts
  interface RefreshActivity {
    id: string;
    title: string;
    subtitle: string;
    durationMinutes: number;
    icon: string;
    bgColor: string;
    textColor: string;
    iconColor: string;
    badgeBg?: string;
    bgImage?: string;
    colSpanDesktop: string;
    type: 'breathing' | 'stretch' | 'observation' | 'neck' | 'posture' | 'eyes' | 'sips';
    guideSteps?: string[];
  }
  ```
- **`CompletedSession`**:
  ```ts
  interface CompletedSession {
    id: string;
    activityId: string;
    activityTitle: string;
    timestamp: string;
    durationMinutes: number;
  }
  ```
- **`UserProfile`** & **`Preferences`**: User profile details (`name`, `role`, `avatarUrl`) and user preferences (`dailyReminder`, `reminderTime`, `soundEffects`).

### Key `OfficeDB` Operations
- `OfficeDB.getMoods()` / `OfficeDB.addMood(entry)` / `OfficeDB.deleteMood(id)`
- `OfficeDB.getCompletedSessions()` / `OfficeDB.logSession(activityId, title, duration)`
- `OfficeDB.getProfile()` / `OfficeDB.updateProfile(partialProfile)`
- `OfficeDB.getPreferences()` / `OfficeDB.updatePreferences(partialPrefs)`
- `OfficeDB.resetDatabase()`

---

## 🎨 UI & Design Conventions

1. **Color Palette**: Dark mode aesthetic using rich obsidian backgrounds (`bg-[#0F1115]`), card overlays (`bg-[#1A1D23]`), muted slate text (`text-[#F8FAFC]`, `text-[#94A3B8]`), and indigo accents (`#6366F1`).
2. **Typography**: Google Fonts *Manrope* as primary body font and *Inter* for auxiliary text.
3. **Icons**: Material Symbols Outlined (`<span className="material-symbols-outlined">...</span>`) paired with Lucide React icons.
4. **Responsive Layout**: Designed for mobile-first & tablet viewports with a bottom sticky navigation bar (`BottomNav.tsx`), adaptive grid cards (`md:col-span-8`, `md:col-span-4`), and centered containers (`max-w-4xl`).

---

## ⚡ Developer & Agent Workflows

### Available Commands
- **Start Local Server**:
  ```bash
  npm run dev
  ```
  *(Runs Vite server at http://localhost:3000)*
- **Type Checking / Linting**:
  ```bash
  npm run lint
  ```
  *(Runs `tsc --noEmit`)*
- **Production Build**:
  ```bash
  npm run build
  ```

### Rules for Sub-Agents & Contributers
1. **Always Verify Types**: Whenever updating props or database models, update [`src/types.ts`](file:///c:/Users/tanti/Documents/mindful-moments/src/types.ts) and run `npm run lint`.
2. **Preserve Asynchronous Flow**: Treat `OfficeDB` methods as true async calls (`await OfficeDB.addMood(...)`).
3. **Design Consistency**: Maintain the established dark theme, color tokens, rounded corners (`rounded-2xl`, `rounded-3xl`), glassmorphism effects, and smooth transitions.
4. **No Direct DOM Mutations**: Always maintain React state invariants and handle async state gracefully (`isInitializing`, `isLoading`, loading fallbacks).
