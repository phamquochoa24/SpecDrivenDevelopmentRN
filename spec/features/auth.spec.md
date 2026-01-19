# Feature: Authentication

> Created: 2026-01-19
> Status: ✅ Implemented
> Version: 1.0.0

---

## 1. Overview

Authentication feature cho phép người dùng đăng nhập vào ứng dụng bằng username/password và đăng xuất khỏi ứng dụng.

### 1.1 Goals

- Xác thực người dùng với backend API
- Lưu trữ token để duy trì session
- Tự động kiểm tra trạng thái đăng nhập khi mở app

### 1.2 Non-Goals (Out of Scope)

- ❌ Đăng ký tài khoản mới
- ❌ Quên mật khẩu / Reset password
- ❌ Social login (Google, Facebook, Apple)
- ❌ Biometric authentication (FaceID, TouchID)
- ❌ Two-factor authentication (2FA)

---

## 2. User Stories

| ID         | User Story                                                                 | Priority |
| ---------- | -------------------------------------------------------------------------- | -------- |
| US-AUTH-01 | Là user, tôi muốn đăng nhập bằng username và password để truy cập ứng dụng | Critical |
| US-AUTH-02 | Là user, tôi muốn được thông báo lỗi khi nhập sai thông tin đăng nhập      | High     |
| US-AUTH-03 | Là user, tôi muốn ứng dụng nhớ trạng thái đăng nhập khi mở lại app         | High     |
| US-AUTH-04 | Là user, tôi muốn đăng xuất khỏi ứng dụng                                  | High     |

---

## 3. Screens

### 3.1 SplashScreen

- **Mục đích**: Hiển thị khi app khởi động, kiểm tra trạng thái auth
- **Behavior**:
  - Hiển thị logo/tên app
  - Check token trong AsyncStorage
  - Nếu có token hợp lệ → Navigate to HomeScreen
  - Nếu không có token → Navigate to LoginScreen
- **Duration**: Tự động chuyển sau khi check xong (không có delay cứng)

### 3.2 LoginScreen

- **Mục đích**: Form đăng nhập cho user
- **UI Elements**:
  | Element | Type | Validation |
  |---------|------|------------|
  | Title | Text | "Welcome back!" |
  | Subtitle | Text | "Please enter your credentials" |
  | Username | TextInput | Required |
  | Password | TextInput (secure) | Required, min 6 chars |
  | Login Button | Button | Disabled khi đang loading |
  | Error Message | Text (red) | Hiển thị khi login fail |

- **Behavior**:
  - Validate form trước khi submit
  - Hiển thị loading indicator khi đang gọi API
  - Hiển thị error message nếu login thất bại
  - Navigate to HomeScreen nếu login thành công

---

## 4. User Flows

### 4.1 Flow: App Launch (Unauthenticated)

```
App Start → SplashScreen → Check Token → No Token → LoginScreen
```

### 4.2 Flow: App Launch (Authenticated)

```
App Start → SplashScreen → Check Token → Valid Token → HomeScreen
```

### 4.3 Flow: Login Success

```
LoginScreen → Enter Credentials → Submit → API Success → Save Token → HomeScreen
```

### 4.4 Flow: Login Failure

```
LoginScreen → Enter Credentials → Submit → API Error → Show Error Message → Stay on LoginScreen
```

### 4.5 Flow: Logout

```
HomeScreen → Tap Logout → Confirm Dialog → Clear Token → LoginScreen
```

---

## 5. API Contract

### 5.1 Login

```
POST /api/auth/login
Content-Type: application/json
```

**Request:**

```json
{
  "username": "string",
  "password": "string"
}
```

**Response (200 OK):**

```json
{
  "accessToken": "string",
  "refreshToken": "string",
  "user": {
    "id": "string",
    "username": "string"
  }
}
```

**Error Response (401 Unauthorized):**

```json
{
  "message": "Invalid username or password",
  "code": "AUTH_INVALID_CREDENTIALS"
}
```

### 5.2 Logout

```
POST /api/auth/logout
Authorization: Bearer {accessToken}
```

**Response (200 OK):**

```json
{
  "success": true
}
```

---

## 6. State Management

### 6.1 Auth State (Redux)

```typescript
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
```

### 6.2 Persisted Data (AsyncStorage)

| Key              | Value               | Purpose            |
| ---------------- | ------------------- | ------------------ |
| `@auth_token`    | accessToken         | API authentication |
| `@refresh_token` | refreshToken        | Token refresh      |
| `@user_data`     | JSON string of User | User info          |

### 6.3 Actions

| Action           | Trigger            | Effect                      |
| ---------------- | ------------------ | --------------------------- |
| `setCredentials` | Login success      | Save user & tokens to state |
| `logout`         | User logout        | Clear all auth data         |
| `restoreAuth`    | App launch         | Restore from AsyncStorage   |
| `setLoading`     | API call start/end | Update loading state        |
| `setError`       | API error          | Set error message           |

---

## 7. Validation Rules

### 7.1 Username

- Required: ✅
- Min length: None
- Max length: None
- Format: Any string

### 7.2 Password

- Required: ✅
- Min length: 6 characters
- Max length: None
- Format: Any string (no pattern requirement)

---

## 8. i18n Keys

```json
{
  "auth": {
    "login": "Login",
    "logout": "Logout",
    "username": "Username",
    "password": "Password",
    "loginButton": "Sign In",
    "loginError": "Invalid username or password",
    "loggingIn": "Signing in...",
    "logoutConfirm": "Are you sure you want to logout?",
    "welcomeBack": "Welcome back!",
    "enterCredentials": "Please enter your credentials to continue"
  },
  "validation": {
    "required": "This field is required",
    "minLength": "Must be at least {{min}} characters"
  }
}
```

---

## 9. Security Considerations

| Concern             | Mitigation                          |
| ------------------- | ----------------------------------- |
| Token storage       | Use AsyncStorage (encrypted on iOS) |
| Password visibility | SecureTextEntry on password field   |
| Token in memory     | Clear on logout                     |
| API communication   | HTTPS only                          |
| Token expiry        | Handle 401 → redirect to login      |

---

## 10. Files Structure

```
/src/features/auth/
├── api/
│   └── auth.api.ts          # RTK Query endpoints
├── hooks/
│   ├── useLoginViewModel.ts  # Login screen logic
│   └── useSplashViewModel.ts # Splash screen logic
├── screens/
│   ├── LoginScreen.tsx       # Login UI
│   └── SplashScreen.tsx      # Splash UI
├── store/
│   └── authSlice.ts          # Redux slice
└── types/
    └── auth.types.ts         # TypeScript types
```

---

## 11. Testing Scenarios

### 11.1 Unit Tests

- [ ] authSlice reducers
- [ ] useLoginViewModel hook
- [ ] useSplashViewModel hook
- [ ] Validation schema

### 11.2 Integration Tests

- [ ] Login flow with mocked API
- [ ] Logout flow
- [ ] Token persistence

### 11.3 E2E Tests

- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] App relaunch with saved token
- [ ] Logout and redirect

---

## 12. Future Enhancements

| Feature         | Priority | Notes                                   |
| --------------- | -------- | --------------------------------------- |
| Forgot Password | Medium   | Cần thêm ForgotPasswordScreen           |
| Remember Me     | Low      | Toggle để save credentials              |
| Biometric Login | Medium   | FaceID/TouchID sau khi đã login lần đầu |
| Token Refresh   | High     | Auto refresh khi token sắp hết hạn      |
| Social Login    | Low      | Google, Facebook, Apple Sign In         |

---

## Changelog

| Version | Date       | Changes                               |
| ------- | ---------- | ------------------------------------- |
| 1.0.0   | 2026-01-19 | Initial implementation - Login/Logout |
