# Constitution

## Purpose

This document defines the core principles, constraints, and non-negotiable rules for the Base Mobile App project. All implementation decisions must align with these principles.

---

## 1. Core Principles

### 1.1 Spec-Driven Development

- The source of truth is ALWAYS the spec files, not existing code
- Never infer behavior from implementation unless explicitly stated in spec
- All features must be traceable to spec requirements

### 1.2 Separation of Concerns

- UI components must be dumb and presentational
- Business logic lives in ViewModel hooks
- API communication is handled exclusively by RTK Query
- State management is centralized in Redux Toolkit

### 1.3 Consistency

- All code follows the same patterns and conventions
- No exceptions to folder structure rules
- Naming conventions are enforced across the entire codebase

---

## 2. Technology Stack (Non-Negotiable)

| Layer        | Technology                |
| ------------ | ------------------------- |
| Framework    | React Native CLI          |
| Language     | TypeScript (strict mode)  |
| Navigation   | React Navigation v6+      |
| Global State | Redux Toolkit             |
| API Layer    | RTK Query                 |
| Forms        | react-hook-form + Yup     |
| i18n         | react-i18next             |
| Styling      | StyleSheet + Theme System |
| Env Config   | react-native-config       |

---

## 3. Architecture Rules

### 3.1 Folder Structure

```
/src
├── /app                    # App entry, providers, navigation
├── /components             # Shared UI components
├── /features               # Feature-based modules
│   ├── /auth
│   ├── /home
│   └── /settings
├── /hooks                  # Shared custom hooks
├── /i18n                   # Internationalization setup
├── /store                  # Redux store configuration
├── /theme                  # Theme system
├── /types                  # Global TypeScript types
└── /utils                  # Utility functions
```

### 3.2 Feature Module Structure

Each feature folder must follow:

```
/features/[feature-name]
├── screens/
│   └── XxxScreen.tsx
├── hooks/
│   └── useXxxViewModel.ts
├── components/             # Feature-specific components
├── api/
│   └── xxx.api.ts
└── types/
    └── xxx.types.ts
```

### 3.3 Import Rules

- ✅ ONLY use path alias `@/` for imports
- ❌ NEVER use relative paths like `../../`
- Path alias `@` maps to `/src`

---

## 4. Redux & RTK Query Rules

### 4.1 Store Setup

- Store configuration lives in `/src/store/index.ts`
- Root API is defined in `/src/store/rootApi.ts`
- Each feature has its own slice file

### 4.2 RTK Query

- `baseQuery` is defined ONCE in `rootApi.ts`
- Feature APIs use `injectEndpoints` pattern
- RTK Query hooks are used ONLY in ViewModel hooks
- Screens must NOT import API slices directly

### 4.3 State Flow

```
Screen → ViewModel (hook) → RTK Query → API → Redux State
```

---

## 5. Internationalization Rules

- All user-facing text MUST use translation keys
- Translation files: `/src/i18n/locales/{lang}.json`
- Use `useTranslation` hook from react-i18next
- Translation keys must be semantic: `screen.element.action`
- ❌ No hard-coded strings in JSX

---

## 6. Theme System Rules

- Theme configuration: `/src/theme/`
- Supported themes: `light`, `dark`
- Use `useTheme` hook to access current theme
- ❌ No hard-coded colors in components
- All colors, spacing, typography from theme

---

## 7. Forbidden Actions

You are STRICTLY FORBIDDEN to:

1. ❌ Introduce libraries not in the tech stack
2. ❌ Change the defined folder structure
3. ❌ Bypass Redux or RTK Query
4. ❌ Hard-code text or colors
5. ❌ Use relative imports
6. ❌ Add features not defined in spec
7. ❌ Use class components
8. ❌ Make direct axios/fetch calls
9. ❌ Put business logic in UI components

---

## 8. Quality Standards

### 8.1 TypeScript

- Strict mode enabled
- No `any` types (use `unknown` if necessary)
- All props must be typed
- All function returns must be typed

### 8.2 Naming Conventions

| Item       | Convention             | Example                |
| ---------- | ---------------------- | ---------------------- |
| Screen     | PascalCase + Screen    | `LoginScreen.tsx`      |
| ViewModel  | usePascalCaseViewModel | `useLoginViewModel.ts` |
| API Slice  | lowercase.api          | `auth.api.ts`          |
| Types      | lowercase.types        | `auth.types.ts`        |
| Components | PascalCase             | `Button.tsx`           |
| Hooks      | useCamelCase           | `useAuth.ts`           |
| Constants  | SCREAMING_SNAKE_CASE   | `API_BASE_URL`         |

### 8.3 Code Review Checklist

- [ ] Spec compliance verified
- [ ] Folder structure correct
- [ ] Naming conventions followed
- [ ] No hard-coded strings/colors
- [ ] RTK Query used correctly
- [ ] TypeScript types complete
- [ ] Path aliases used

---

## 9. API Contract

### 9.1 Authentication Endpoints

```
POST /api/auth/login
Request:
{
  "username": string,
  "password": string
}
Response:
{
  "accessToken": string,
  "refreshToken": string,
  "user": {
    "id": string,
    "username": string
  }
}

POST /api/auth/logout
Headers: Authorization: Bearer {token}
Response:
{
  "success": boolean
}
```

### 9.2 Base Configuration

- Base URL: Environment variable `API_BASE_URL`
- Auth header: `Authorization: Bearer {accessToken}`
- Content-Type: `application/json`

---

## 10. Environment Configuration

### 10.1 Library

- Use `react-native-config` for environment variables
- Documentation: https://github.com/luggit/react-native-config

### 10.2 Environment Files

```
/.env                 # Default/Development (gitignored)
/.env.example         # Template (committed)
/.env.staging         # Staging environment
/.env.production      # Production environment
```

### 10.3 Required Variables

| Variable       | Description          | Example                                |
| -------------- | -------------------- | -------------------------------------- |
| `API_BASE_URL` | Backend API base URL | `https://api.example.com`              |
| `APP_ENV`      | Current environment  | `development`, `staging`, `production` |

### 10.4 Usage Rules

- ✅ Access via `Config.VARIABLE_NAME`
- ✅ Import from `react-native-config`
- ✅ Create types in `/src/types/env.d.ts`
- ❌ NEVER commit `.env` file (only `.env.example`)
- ❌ NEVER hard-code environment-specific values

### 10.5 TypeScript Types

```typescript
// /src/types/env.d.ts
declare module 'react-native-config' {
  export interface NativeConfig {
    API_BASE_URL: string;
    APP_ENV: 'development' | 'staging' | 'production';
  }

  export const Config: NativeConfig;
  export default Config;
}
```

---

## 11. Version Control

- Commit messages follow conventional commits
- Feature branches: `feature/{task-id}-description`
- No direct commits to main branch
