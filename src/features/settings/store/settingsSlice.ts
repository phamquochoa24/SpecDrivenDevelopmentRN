/**
 * Settings State Slice
 * Redux slice for app settings (language, theme)
 * Note: Theme and language are persisted via their own providers
 * This slice is for additional settings if needed
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SettingsState } from '../types/settings.types';
import { SupportedLanguage } from '@/i18n';
import { ThemeMode } from '@/theme';

const initialState: SettingsState = {
  language: 'en',
  themeMode: 'light',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<SupportedLanguage>) => {
      state.language = action.payload;
    },
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.themeMode = action.payload;
    },
    resetSettings: () => initialState,
  },
});

export const { setLanguage, setThemeMode, resetSettings } =
  settingsSlice.actions;

export default settingsSlice.reducer;
