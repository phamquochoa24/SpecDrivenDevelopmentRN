# Implementation Plan

> Generated from: `/spec/spec.md`
> Date: 2026-01-19

---

## Overview

This plan outlines the implementation phases for the Base Mobile App. Each phase builds upon the previous one, ensuring a solid foundation before adding features.

---

## Phase 1: Project Foundation

### 1.1 Install Required Dependencies

Install all required libraries as defined in constitution:

- Redux Toolkit & RTK Query
- React Navigation
- react-hook-form & Yup
- react-i18next
- @react-native-async-storage/async-storage

### 1.2 Configure TypeScript Path Aliases

- Update `tsconfig.json` with `@` alias
- Update `babel.config.js` with module-resolver

### 1.3 Create Folder Structure

Set up the complete `/src` directory structure as defined in constitution.

### 1.4 Configure Native Environment

- Configure `react-native-config` for Android (`build.gradle`, `proguard-rules.pro`)
- Configure `react-native-config` for iOS (`Podfile`)
- Setup environment files (`.env`, `.env.example`)

---

## Phase 2: Core Infrastructure

### 2.1 Theme System

- Create theme types and interfaces
- Define light and dark theme palettes
- Create ThemeProvider context
- Create `useTheme` hook
- Create base UI components (Button, Input, Text)

### 2.2 Internationalization (i18n)

- Configure i18next
- Create translation files (en.json, vi.json)
- Create `useTranslation` wrapper hook
- Define translation keys structure

### 2.3 Redux Store Setup

- Create store configuration
- Create root API slice with baseQuery
- Configure middleware
- Create typed hooks (useAppSelector, useAppDispatch)

---

## Phase 3: Navigation

### 3.1 Navigation Structure

- Create navigation types
- Create RootNavigator
- Create AuthStack (unauthenticated screens)
- Create MainStack (authenticated screens)
- Create navigation container with auth state logic

---

## Phase 4: Authentication Feature

### 4.1 Auth Types

- Define User type
- Define LoginRequest/Response types
- Define AuthState type

### 4.2 Auth API Slice

- Create auth.api.ts with RTK Query
- Implement login mutation
- Implement logout mutation

### 4.3 Auth State Slice

- Create authSlice with Redux Toolkit
- Handle token storage
- Handle user state

### 4.4 Auth Screens

- Create SplashScreen
- Create LoginScreen
- Create useLoginViewModel hook

---

## Phase 5: Home Feature

### 5.1 Home Screen

- Create HomeScreen layout
- Display user info
- Add navigation to Settings
- Add logout button
- Create useHomeViewModel hook

---

## Phase 6: Settings Feature

### 6.1 Settings Types

- Define available languages
- Define available themes

### 6.2 Settings State Slice

- Create settingsSlice
- Store language preference
- Store theme preference
- Persist settings to AsyncStorage

### 6.3 Settings Screen

- Create SettingsScreen
- Language picker component
- Theme picker component
- Create useSettingsViewModel hook

---

## Phase 7: Integration & Polish

### 7.1 App Entry Point

- Update App.tsx with all providers
- Integrate navigation with auth state
- Apply theme and i18n globally

### 7.2 Testing

- Verify all user flows work
- Test language switching
- Test theme switching
- Test login/logout flow

---

## Dependencies Graph

```
Phase 1 (Foundation)
    ↓
Phase 2 (Infrastructure)
    ↓
Phase 3 (Navigation)
    ↓
Phase 4 (Auth) ←→ Phase 5 (Home)
                      ↓
               Phase 6 (Settings)
                      ↓
               Phase 7 (Integration)
```

---

## Risk Mitigation

| Risk                       | Mitigation                                  |
| -------------------------- | ------------------------------------------- |
| Missing dependencies       | Install all deps in Phase 1                 |
| Path alias issues          | Configure both tsconfig and babel           |
| State persistence          | Use AsyncStorage with proper error handling |
| Navigation state conflicts | Clear auth state properly on logout         |

---

## Estimated Effort

| Phase     | Complexity | Tasks        |
| --------- | ---------- | ------------ |
| Phase 1   | Low        | 3            |
| Phase 2   | Medium     | 6            |
| Phase 3   | Medium     | 4            |
| Phase 4   | High       | 7            |
| Phase 5   | Low        | 2            |
| Phase 6   | Medium     | 4            |
| Phase 7   | Low        | 2            |
| **Total** |            | **28 tasks** |
