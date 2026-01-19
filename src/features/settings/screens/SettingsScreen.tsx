/**
 * SettingsScreen
 * Settings screen with language and theme pickers
 * Changes apply immediately as per spec
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import { useSettingsViewModel } from '../hooks/useSettingsViewModel';

export const SettingsScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const {
    currentLanguage,
    languages,
    onLanguageChange,
    currentTheme,
    themes,
    onThemeChange,
  } = useSettingsViewModel();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
    >
      {/* Language Section */}
      <View style={styles.section}>
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSize.sm,
              marginBottom: theme.spacing.sm,
              paddingHorizontal: theme.spacing.lg,
            },
          ]}
        >
          {t('settings.language').toUpperCase()}
        </Text>
        <View
          style={[
            styles.optionsContainer,
            {
              backgroundColor: theme.colors.surface,
              borderTopWidth: 1,
              borderBottomWidth: 1,
              borderColor: theme.colors.border,
            },
          ]}
        >
          {languages.map((lang, index) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                styles.optionRow,
                {
                  paddingHorizontal: theme.spacing.lg,
                  paddingVertical: theme.spacing.md,
                  borderBottomWidth: index < languages.length - 1 ? 1 : 0,
                  borderBottomColor: theme.colors.border,
                },
              ]}
              onPress={() => onLanguageChange(lang.code)}
            >
              <Text
                style={[
                  styles.optionText,
                  {
                    color: theme.colors.textPrimary,
                    fontSize: theme.typography.fontSize.md,
                  },
                ]}
              >
                {lang.name}
              </Text>
              {currentLanguage === lang.code && (
                <Text
                  style={[styles.checkmark, { color: theme.colors.primary }]}
                >
                  ✓
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Theme Section */}
      <View style={[styles.section, { marginTop: theme.spacing.xl }]}>
        <Text
          style={[
            styles.sectionTitle,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSize.sm,
              marginBottom: theme.spacing.sm,
              paddingHorizontal: theme.spacing.lg,
            },
          ]}
        >
          {t('settings.theme').toUpperCase()}
        </Text>
        <View
          style={[
            styles.optionsContainer,
            {
              backgroundColor: theme.colors.surface,
              borderTopWidth: 1,
              borderBottomWidth: 1,
              borderColor: theme.colors.border,
            },
          ]}
        >
          {themes.map((themeOption, index) => (
            <TouchableOpacity
              key={themeOption.code}
              style={[
                styles.optionRow,
                {
                  paddingHorizontal: theme.spacing.lg,
                  paddingVertical: theme.spacing.md,
                  borderBottomWidth: index < themes.length - 1 ? 1 : 0,
                  borderBottomColor: theme.colors.border,
                },
              ]}
              onPress={() => onThemeChange(themeOption.code)}
            >
              <View style={styles.optionContent}>
                <Text style={styles.themeIcon}>
                  {themeOption.code === 'light' ? '☀️' : '🌙'}
                </Text>
                <Text
                  style={[
                    styles.optionText,
                    {
                      color: theme.colors.textPrimary,
                      fontSize: theme.typography.fontSize.md,
                    },
                  ]}
                >
                  {themeOption.name}
                </Text>
              </View>
              {currentTheme === themeOption.code && (
                <Text
                  style={[styles.checkmark, { color: theme.colors.primary }]}
                >
                  ✓
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontWeight: '600',
  },
  optionsContainer: {},
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  themeIcon: {
    fontSize: 20,
  },
  optionText: {},
  checkmark: {
    fontSize: 18,
    fontWeight: '600',
  },
});
