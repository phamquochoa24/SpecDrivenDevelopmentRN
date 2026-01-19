# Product Specification

> Version: 1.0.0
> Last Updated: 2026-01-19

## 1. Application Overview

- App Name: Base Mobile App
- Platform: iOS / Android
- Purpose: A basic mobile application demonstrating authentication, language switching, and theme switching.

## 2. Target Users

- End users
- Single user role
- No admin role

## 3. Core Features

| Feature        | Spec File                               | Status         |
| -------------- | --------------------------------------- | -------------- |
| Authentication | [auth.spec.md](./features/auth.spec.md) | ✅ Implemented |
| Home           | (inline - simple)                       | ✅ Implemented |
| Settings       | (inline - simple)                       | ✅ Implemented |

### 3.1 Authentication

See: `/spec/features/auth.spec.md`

### 3.2 Home (Simple - No separate spec needed)

- Display welcome message with username
- Navigate to Settings
- Logout button with confirmation

### 3.3 Settings (Simple - No separate spec needed)

- Language picker (English, Vietnamese)
- Theme picker (Light, Dark)
- Changes apply immediately

## 4. Screens

- SplashScreen → [auth.spec.md](./features/auth.spec.md)
- LoginScreen → [auth.spec.md](./features/auth.spec.md)
- HomeScreen
- SettingsScreen

## 5. User Flows

- App launch → Splash → Login → Home
- Home → Settings → Change language → Apply immediately
- Home → Settings → Change theme → Apply immediately
- User logs out → Back to Login

## 6. API

- Backend exists
- REST API
- Authentication via token
- API contract defined in feature specs

## 7. Internationalization (i18n)

- Support multiple languages
- Default language: English
- Supported: English (en), Vietnamese (vi)
- All user-facing text must use translation keys
- No hard-coded strings in UI

## 8. Theme

- Support multiple color themes (light, dark)
- No hard-coded colors
- Colors and typography must come from theme system

## 9. Out of Scope (Global)

- User registration
- Password recovery
- Push notifications
- Offline support

---

## Feature Specs Index

| Feature                   | File                          | Status |
| ------------------------- | ----------------------------- | ------ |
| Auth                      | `/spec/features/auth.spec.md` | ✅     |
| _(Add new features here)_ |                               |        |

---

## How to Add New Features

1. Create new file: `/spec/features/[feature-name].spec.md`
2. Use the template from existing feature specs
3. Update this index table
4. Update `plan.md` and `tasks.md`
5. Implement according to spec
