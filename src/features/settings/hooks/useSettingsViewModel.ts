/**
 * Settings ViewModel Hook
 * Handles settings screen logic
 */

import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme, ThemeMode } from '@/theme';
import {
  changeLanguage,
  getCurrentLanguage,
  SupportedLanguage,
  SUPPORTED_LANGUAGES,
} from '@/i18n';

interface UseSettingsViewModelReturn {
  // Language
  currentLanguage: SupportedLanguage;
  languages: Array<{ code: SupportedLanguage; name: string }>;
  onLanguageChange: (language: SupportedLanguage) => void;

  // Theme
  currentTheme: ThemeMode;
  themes: Array<{ code: ThemeMode; name: string }>;
  onThemeChange: (theme: ThemeMode) => void;
}

export const useSettingsViewModel = (): UseSettingsViewModelReturn => {
  const { t } = useTranslation();
  const { themeMode, setThemeMode } = useTheme();

  // Language options
  const languages: Array<{ code: SupportedLanguage; name: string }> = [
    { code: 'en', name: SUPPORTED_LANGUAGES.en },
    { code: 'vi', name: SUPPORTED_LANGUAGES.vi },
  ];

  // Theme options with translated names
  const themes: Array<{ code: ThemeMode; name: string }> = [
    { code: 'light', name: t('settings.lightTheme') },
    { code: 'dark', name: t('settings.darkTheme') },
  ];

  const currentLanguage = getCurrentLanguage();

  const onLanguageChange = useCallback(async (language: SupportedLanguage) => {
    await changeLanguage(language);
  }, []);

  const onThemeChange = useCallback(
    (theme: ThemeMode) => {
      setThemeMode(theme);
    },
    [setThemeMode],
  );

  return {
    currentLanguage,
    languages,
    onLanguageChange,
    currentTheme: themeMode,
    themes,
    onThemeChange,
  };
};
