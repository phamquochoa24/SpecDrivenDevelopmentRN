/**
 * Auth State Slice
 * Redux slice for authentication state management
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthState, User, LoginResponse } from '../types/auth.types';

const AUTH_TOKEN_KEY = '@auth_token';
const REFRESH_TOKEN_KEY = '@refresh_token';
const USER_KEY = '@user_data';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true, // Start as true to check stored auth
  error: null,
};

// Async storage helpers
export const persistAuth = async (data: LoginResponse): Promise<void> => {
  try {
    await AsyncStorage.multiSet([
      [AUTH_TOKEN_KEY, data.accessToken],
      [REFRESH_TOKEN_KEY, data.refreshToken],
      [USER_KEY, JSON.stringify(data.user)],
    ]);
  } catch (error) {
    console.error('Failed to persist auth data:', error);
  }
};

export const clearPersistedAuth = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([
      AUTH_TOKEN_KEY,
      REFRESH_TOKEN_KEY,
      USER_KEY,
    ]);
  } catch (error) {
    console.error('Failed to clear auth data:', error);
  }
};

export const loadPersistedAuth = async (): Promise<{
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
}> => {
  try {
    const values = await AsyncStorage.multiGet([
      AUTH_TOKEN_KEY,
      REFRESH_TOKEN_KEY,
      USER_KEY,
    ]);
    const accessToken = values[0][1];
    const refreshToken = values[1][1];
    const userStr = values[2][1];

    return {
      accessToken,
      refreshToken,
      user: userStr ? JSON.parse(userStr) : null,
    };
  } catch (error) {
    console.error('Failed to load auth data:', error);
    return { user: null, accessToken: null, refreshToken: null };
  }
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<LoginResponse>) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
    },
    logout: state => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    restoreAuth: (
      state,
      action: PayloadAction<{
        user: User | null;
        accessToken: string | null;
        refreshToken: string | null;
      }>,
    ) => {
      const { user, accessToken, refreshToken } = action.payload;
      if (user && accessToken) {
        state.user = user;
        state.accessToken = accessToken;
        state.refreshToken = refreshToken;
        state.isAuthenticated = true;
      }
      state.isLoading = false;
    },
  },
});

export const { setCredentials, logout, setLoading, setError, restoreAuth } =
  authSlice.actions;

export default authSlice.reducer;
