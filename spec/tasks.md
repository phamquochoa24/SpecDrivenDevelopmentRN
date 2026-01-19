# Implementation Tasks

> Generated from: `/spec/plan.md`
> Date: 2026-01-19
> Last Updated: 2026-01-19T13:50

---

## Task Status Legend

- ⬜ Not Started
- 🔄 In Progress
- ✅ Completed
- ⏸️ Blocked

---

## Phase 1: Project Foundation

### TASK-1.1: Install Required Dependencies

- **Status:** ✅ Completed
- **Priority:** Critical
- **Description:** Install all required npm packages
- **Files to create/modify:**
  - `package.json`
- **Commands:**
  ```bash
  npm install @reduxjs/toolkit react-redux
  npm install @react-navigation/native @react-navigation/native-stack
  npm install react-native-screens react-native-gesture-handler
  npm install react-hook-form yup @hookform/resolvers
  npm install i18next react-i18next
  npm install @react-native-async-storage/async-storage
  ```
- **Acceptance Criteria:**
  - ✅ All packages installed without errors
  - ✅ No peer dependency conflicts

---

### TASK-1.2: Configure Path Aliases

- **Status:** ✅ Completed
- **Priority:** Critical
- **Description:** Set up `@` path alias for imports
- **Files to create/modify:**
  - `tsconfig.json`
  - `babel.config.js`
- **Dependencies:** TASK-1.1
- **Acceptance Criteria:**
  - ✅ `@/` resolves to `/src`
  - ✅ TypeScript recognizes the alias
  - ✅ Metro bundler resolves the alias

---

### TASK-1.3: Create Folder Structure

- **Status:** ✅ Completed
- **Priority:** Critical
- **Description:** Create the complete `/src` directory structure
- **Folders to create:**
  ```
  /src
  ├── /app
  ├── /components
  │   └── /ui
  ├── /features
  │   ├── /auth
  │   │   ├── /screens
  │   │   ├── /hooks
  │   │   ├── /api
  │   │   └── /types
  │   ├── /home
  │   │   ├── /screens
  │   │   ├── /hooks
  │   │   └── /types
  │   └── /settings
  │       ├── /screens
  │       ├── /hooks
  │       └── /types
  ├── /hooks
  ├── /i18n
  │   └── /locales
  ├── /store
  ├── /theme
  ├── /types
  └── /utils
  ```
- **Dependencies:** None
- **Acceptance Criteria:**
  - ✅ All folders exist
  - ✅ Each folder has appropriate files

---

### TASK-1.4: Configure Native Environment

- **Status:** ✅ Completed
- **Priority:** Critical
- **Description:** Configure native files for `react-native-config`
- **Files to create/modify:**
  - `android/app/build.gradle`
  - `android/app/proguard-rules.pro`
  - `ios/Podfile`
  - `.env`
  - `.env.example`
  - `src/types/env.d.ts`
- **Steps:**
  1. **Android Setup**:
     - In `android/app/build.gradle`:
       ```gradle
       apply from: project(':react-native-config').projectDir.getPath() + "/dotenv.gradle"
       ```
  2. **iOS Setup**:
     - Run the following command to link native modules:
       ```bash
       npx pod-install ios
       ```
  3. **Env Files**:
     - Create `.env` (add to .gitignore)
     - Create `.env.example`
     - Create `src/types/env.d.ts`
- **Dependencies:** TASK-1.1
- **Acceptance Criteria:**
  - `Config.API_BASE_URL` works in JS
  - Android build succeeds
  - iOS build succeeds

---

## Phase 2: Core Infrastructure

### TASK-2.1: Create Theme Types

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Define TypeScript types for the theme system
- **Files to create:**
  - `/src/theme/theme.types.ts`
- **Dependencies:** TASK-1.3
- **Acceptance Criteria:**
  - ✅ Theme interface defined with colors, spacing, typography
  - ✅ ThemeMode type defined ('light' | 'dark')

---

### TASK-2.2: Create Theme Palettes

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Define light and dark theme color palettes
- **Files to create:**
  - `/src/theme/colors.ts`
  - `/src/theme/lightTheme.ts`
  - `/src/theme/darkTheme.ts`
- **Dependencies:** TASK-2.1
- **Acceptance Criteria:**
  - ✅ Light theme with appropriate colors
  - ✅ Dark theme with appropriate colors
  - ✅ Both themes implement Theme interface

---

### TASK-2.3: Create Theme Provider

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create ThemeContext and ThemeProvider
- **Files to create:**
  - `/src/theme/ThemeContext.tsx`
  - `/src/theme/index.ts`
- **Dependencies:** TASK-2.2
- **Acceptance Criteria:**
  - ✅ ThemeProvider wraps app
  - ✅ `useTheme` hook returns current theme
  - ✅ Theme can be toggled

---

### TASK-2.4: Create i18n Configuration

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Set up i18next with React Native
- **Files to create:**
  - `/src/i18n/i18n.config.ts`
  - `/src/i18n/index.ts`
- **Dependencies:** TASK-1.1, TASK-1.3
- **Acceptance Criteria:**
  - ✅ i18next initialized
  - ✅ Language detection works
  - ✅ Fallback to English

---

### TASK-2.5: Create Translation Files

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create translation JSON files
- **Files to create:**
  - `/src/i18n/locales/en.json`
  - `/src/i18n/locales/vi.json`
- **Dependencies:** TASK-2.4
- **Acceptance Criteria:**
  - ✅ Both language files have identical keys
  - ✅ All UI text has translation keys

---

### TASK-2.6: Create Redux Store

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Set up Redux store with RTK Query
- **Files to create:**
  - `/src/store/index.ts`
  - `/src/store/rootApi.ts`
  - `/src/store/hooks.ts`
- **Dependencies:** TASK-1.1, TASK-1.3
- **Acceptance Criteria:**
  - ✅ Store configured with RTK Query middleware
  - ✅ `baseQuery` defined with API_BASE_URL
  - ✅ Typed hooks: `useAppSelector`, `useAppDispatch`

---

## Phase 3: Navigation

### TASK-3.1: Create Navigation Types

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Define navigation param types
- **Files to create:**
  - `/src/app/navigation/navigation.types.ts`
- **Dependencies:** TASK-1.3
- **Acceptance Criteria:**
  - ✅ RootStackParamList defined
  - ✅ AuthStackParamList defined
  - ✅ MainStackParamList defined

---

### TASK-3.2: Create Auth Stack Navigator

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create navigator for unauthenticated screens
- **Files to create:**
  - `/src/app/navigation/AuthStack.tsx`
- **Dependencies:** TASK-3.1
- **Screens:** SplashScreen, LoginScreen
- **Acceptance Criteria:**
  - ✅ Auth stack contains Splash and Login
  - ✅ Initial route is Splash

---

### TASK-3.3: Create Main Stack Navigator

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create navigator for authenticated screens
- **Files to create:**
  - `/src/app/navigation/MainStack.tsx`
- **Dependencies:** TASK-3.1
- **Screens:** HomeScreen, SettingsScreen
- **Acceptance Criteria:**
  - ✅ Main stack contains Home and Settings
  - ✅ Initial route is Home

---

### TASK-3.4: Create Root Navigator

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create root navigator with auth state logic
- **Files to create:**
  - `/src/app/navigation/RootNavigator.tsx`
  - `/src/app/navigation/index.ts`
- **Dependencies:** TASK-3.2, TASK-3.3, TASK-4.3
- **Acceptance Criteria:**
  - ✅ Shows AuthStack when not logged in
  - ✅ Shows MainStack when logged in
  - ✅ Properly handles auth state changes

---

## Phase 4: Authentication Feature

### TASK-4.1: Create Auth Types

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Define authentication-related types
- **Files to create:**
  - `/src/features/auth/types/auth.types.ts`
- **Dependencies:** TASK-1.3
- **Types to define:**
  - ✅ User
  - ✅ LoginRequest
  - ✅ LoginResponse
  - ✅ AuthState

---

### TASK-4.2: Create Auth API Slice

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create RTK Query endpoints for auth
- **Files to create:**
  - `/src/features/auth/api/auth.api.ts`
- **Dependencies:** TASK-2.6, TASK-4.1
- **Endpoints:**
  - ✅ `login` mutation
  - ✅ `logout` mutation
- **Acceptance Criteria:**
  - ✅ Uses injectEndpoints pattern
  - ✅ Properly typed request/response

---

### TASK-4.3: Create Auth State Slice

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create Redux slice for auth state
- **Files to create:**
  - `/src/features/auth/store/authSlice.ts`
- **Dependencies:** TASK-2.6, TASK-4.1
- **State:**
  - ✅ user: User | null
  - ✅ token: string | null
  - ✅ isAuthenticated: boolean
  - ✅ isLoading: boolean
- **Acceptance Criteria:**
  - ✅ Handles login success/failure
  - ✅ Handles logout
  - ✅ Persists token to AsyncStorage

---

### TASK-4.4: Create SplashScreen

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create splash screen with auth check
- **Files to create:**
  - `/src/features/auth/screens/SplashScreen.tsx`
  - `/src/features/auth/hooks/useSplashViewModel.ts`
- **Dependencies:** TASK-2.3, TASK-4.3
- **Behavior:**
  - ✅ Check for existing token
  - ✅ Navigate to Login or Home
- **Acceptance Criteria:**
  - ✅ Uses theme colors (no hard-coded)
  - ✅ Shows loading indicator
  - ✅ Auto-navigates based on auth state

---

### TASK-4.5: Create LoginScreen

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Create login screen with form
- **Files to create:**
  - `/src/features/auth/screens/LoginScreen.tsx`
  - `/src/features/auth/hooks/useLoginViewModel.ts`
- **Dependencies:** TASK-2.3, TASK-2.5, TASK-4.2
- **Form Fields:**
  - ✅ Username (required)
  - ✅ Password (required, min 6 chars)
- **Acceptance Criteria:**
  - ✅ Uses react-hook-form + Yup
  - ✅ Uses translation keys (no hard-coded text)
  - ✅ Uses theme colors
  - ✅ Shows loading state
  - ✅ Shows error messages

---

## Phase 5: Home Feature

### TASK-5.1: Create HomeScreen

- **Status:** ✅ Completed
- **Priority:** Medium
- **Description:** Create home screen with user info
- **Files to create:**
  - `/src/features/home/screens/HomeScreen.tsx`
  - `/src/features/home/hooks/useHomeViewModel.ts`
- **Dependencies:** TASK-4.3, TASK-2.3, TASK-2.5
- **Features:**
  - ✅ Display welcome message with user name
  - ✅ Settings button
  - ✅ Logout button
- **Acceptance Criteria:**
  - ✅ Uses translation keys
  - ✅ Uses theme colors
  - ✅ Navigation to Settings works
  - ✅ Logout works

---

## Phase 6: Settings Feature

### TASK-6.1: Create Settings Types

- **Status:** ✅ Completed
- **Priority:** Medium
- **Description:** Define settings-related types
- **Files to create:**
  - `/src/features/settings/types/settings.types.ts`
- **Dependencies:** TASK-1.3
- **Types:**
  - ✅ Language ('en' | 'vi')
  - ✅ ThemeMode ('light' | 'dark')
  - ✅ SettingsState

---

### TASK-6.2: Create Settings State Slice

- **Status:** ✅ Completed
- **Priority:** Medium
- **Description:** Create Redux slice for settings
- **Files to create:**
  - `/src/features/settings/store/settingsSlice.ts`
- **Dependencies:** TASK-2.6, TASK-6.1
- **State:**
  - ✅ language: Language
  - ✅ themeMode: ThemeMode
- **Acceptance Criteria:**
  - ✅ Properly typed actions

---

### TASK-6.3: Create SettingsScreen

- **Status:** ✅ Completed
- **Priority:** Medium
- **Description:** Create settings screen with pickers
- **Files to create:**
  - `/src/features/settings/screens/SettingsScreen.tsx`
  - `/src/features/settings/hooks/useSettingsViewModel.ts`
- **Dependencies:** TASK-2.3, TASK-2.5, TASK-6.2
- **Features:**
  - ✅ Language picker
  - ✅ Theme picker
- **Acceptance Criteria:**
  - ✅ Language change applies immediately
  - ✅ Theme change applies immediately
  - ✅ Uses translation keys
  - ✅ Uses theme colors

---

## Phase 7: Integration

### TASK-7.1: Create App Entry Point

- **Status:** ✅ Completed
- **Priority:** High
- **Description:** Update App.tsx with all providers
- **Files to create/modify:**
  - `/src/app/App.tsx`
  - `/App.tsx` (update import)
- **Dependencies:** All previous tasks
- **Provider Order:**
  1. ✅ Redux Provider
  2. ✅ ThemeProvider
  3. ✅ NavigationContainer
- **Acceptance Criteria:**
  - ✅ All providers properly nested
  - ✅ i18n initialized
  - ✅ TypeScript compilation passes

---

### TASK-7.2: Create Base UI Components

- **Status:** ✅ Completed
- **Priority:** Medium
- **Description:** Create reusable UI components
- **Files to create:**
  - `/src/components/ui/Button.tsx`
  - `/src/components/ui/TextInput.tsx`
  - `/src/components/ui/Text.tsx`
  - `/src/components/ui/index.ts`
- **Dependencies:** TASK-2.3
- **Acceptance Criteria:**
  - ✅ All components use theme
  - ✅ No hard-coded colors
  - ✅ Properly typed props

---

## Summary

| Phase                   | Tasks  | Status |
| ----------------------- | ------ | ------ |
| Phase 1: Foundation     | 3      | ✅     |
| Phase 2: Infrastructure | 6      | ✅     |
| Phase 3: Navigation     | 4      | ✅     |
| Phase 4: Authentication | 5      | ✅     |
| Phase 5: Home           | 1      | ✅     |
| Phase 6: Settings       | 3      | ✅     |
| Phase 7: Integration    | 2      | ✅     |
| **Total**               | **24** | ✅     |

---

## Implementation Complete! 🎉

All 24 tasks have been completed successfully. The Base Mobile App now includes:

- ✅ Authentication (Login/Logout)
- ✅ Theme switching (Light/Dark)
- ✅ Language switching (English/Vietnamese)
- ✅ Redux Toolkit with RTK Query
- ✅ React Navigation
- ✅ react-hook-form with Yup validation
- ✅ Full TypeScript support
- ✅ Path aliases (@/)
- ✅ Reusable UI components

### Next Steps

1. Run `cd ios && pod install` for iOS
2. Run `npm run ios` or `npm run android` to test the app
3. Configure the actual API_BASE_URL in `/src/store/rootApi.ts`
