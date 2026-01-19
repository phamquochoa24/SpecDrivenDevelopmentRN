/**
 * Color palette definitions for light and dark themes
 */

import { ThemeColors } from './theme.types';

export const lightColors: ThemeColors = {
  // Primary colors
  primary: '#3B82F6',
  primaryLight: '#60A5FA',
  primaryDark: '#2563EB',

  // Secondary colors
  secondary: '#8B5CF6',
  secondaryLight: '#A78BFA',
  secondaryDark: '#7C3AED',

  // Background colors
  background: '#F8FAFC',
  surface: '#FFFFFF',
  card: '#FFFFFF',

  // Text colors
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  textDisabled: '#94A3B8',
  textInverse: '#FFFFFF',

  // Status colors
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Border colors
  border: '#E2E8F0',
  borderLight: '#F1F5F9',

  // Other
  divider: '#E2E8F0',
  overlay: 'rgba(0, 0, 0, 0.5)',
  placeholder: '#94A3B8',
};

export const darkColors: ThemeColors = {
  // Primary colors
  primary: '#60A5FA',
  primaryLight: '#93C5FD',
  primaryDark: '#3B82F6',

  // Secondary colors
  secondary: '#A78BFA',
  secondaryLight: '#C4B5FD',
  secondaryDark: '#8B5CF6',

  // Background colors
  background: '#0F172A',
  surface: '#1E293B',
  card: '#1E293B',

  // Text colors
  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  textDisabled: '#64748B',
  textInverse: '#1E293B',

  // Status colors
  success: '#4ADE80',
  warning: '#FBBF24',
  error: '#F87171',
  info: '#60A5FA',

  // Border colors
  border: '#334155',
  borderLight: '#475569',

  // Other
  divider: '#334155',
  overlay: 'rgba(0, 0, 0, 0.7)',
  placeholder: '#64748B',
};
