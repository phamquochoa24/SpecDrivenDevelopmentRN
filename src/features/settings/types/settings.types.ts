/**
 * Settings type definitions
 */

import { SupportedLanguage } from '@/i18n';
import { ThemeMode } from '@/theme';

export interface SettingsState {
  language: SupportedLanguage;
  themeMode: ThemeMode;
}
