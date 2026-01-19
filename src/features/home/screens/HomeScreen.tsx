/**
 * HomeScreen
 * Main screen shown after login
 * Displays welcome message and navigation options
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import { useHomeViewModel } from '../hooks/useHomeViewModel';

export const HomeScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { username, navigateToSettings, handleLogout, isLoggingOut } =
    useHomeViewModel();

  const confirmLogout = () => {
    Alert.alert(
      t('auth.logout'),
      t('auth.logoutConfirm'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('auth.logout'),
          style: 'destructive',
          onPress: handleLogout,
        },
      ],
      { cancelable: true },
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.colors.primary,
            padding: theme.spacing.lg,
          },
        ]}
      >
        <Text
          style={[
            styles.welcomeText,
            {
              color: theme.colors.textInverse,
              fontSize: theme.typography.fontSize.xxl,
            },
          ]}
        >
          {t('home.welcome', { name: username })}
        </Text>
      </View>

      {/* Content */}
      <View
        style={[
          styles.content,
          {
            padding: theme.spacing.lg,
          },
        ]}
      >
        {/* Settings Button */}
        <TouchableOpacity
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.border,
              padding: theme.spacing.lg,
            },
          ]}
          onPress={navigateToSettings}
        >
          <Text
            style={[
              styles.cardTitle,
              {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.fontSize.lg,
              },
            ]}
          >
            ⚙️ {t('settings.title')}
          </Text>
          <Text
            style={[
              styles.cardSubtitle,
              {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.fontSize.sm,
              },
            ]}
          >
            {t('home.goToSettings')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <View style={[styles.footer, { padding: theme.spacing.lg }]}>
        <TouchableOpacity
          style={[
            styles.logoutButton,
            {
              backgroundColor: theme.colors.error,
              borderRadius: theme.borderRadius.md,
            },
            isLoggingOut && { opacity: 0.7 },
          ]}
          onPress={confirmLogout}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? (
            <ActivityIndicator color={theme.colors.textInverse} />
          ) : (
            <Text
              style={[
                styles.logoutText,
                {
                  color: theme.colors.textInverse,
                  fontSize: theme.typography.fontSize.md,
                },
              ]}
            >
              {t('auth.logout')}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    justifyContent: 'center',
  },
  welcomeText: {
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    gap: 16,
  },
  card: {
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
  cardSubtitle: {},
  footer: {},
  logoutButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutText: {
    fontWeight: '600',
  },
});
