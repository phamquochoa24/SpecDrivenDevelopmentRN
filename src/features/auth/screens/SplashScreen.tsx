/**
 * SplashScreen
 * Initial screen shown on app launch
 * Checks authentication status and navigates accordingly
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { useSplashViewModel } from '../hooks/useSplashViewModel';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';

export const SplashScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { isLoading } = useSplashViewModel();

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Text
        style={[
          styles.title,
          {
            color: theme.colors.primary,
            fontSize: theme.typography.fontSize.xxxl,
          },
        ]}
      >
        Base App
      </Text>
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text
            style={[
              styles.loadingText,
              {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.fontSize.md,
              },
            ]}
          >
            {t('common.loading')}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 24,
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
  },
});
