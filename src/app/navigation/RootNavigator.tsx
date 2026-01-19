/**
 * Root Navigator
 * Switches between Auth and Main stacks based on authentication state
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStack } from './AuthStack';
import { MainStack } from './MainStack';
import { useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme';

const Stack = createNativeStackNavigator();

export const RootNavigator: React.FC = () => {
  const { theme } = useTheme();
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  const navigationTheme = {
    dark: theme.mode === 'dark',
    colors: {
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.textPrimary,
      border: theme.colors.border,
      notification: theme.colors.error,
    },
    fonts: {
      regular: {
        fontFamily: theme.typography.fontFamily.regular,
        fontWeight: '400' as const,
      },
      medium: {
        fontFamily: theme.typography.fontFamily.medium,
        fontWeight: '500' as const,
      },
      bold: {
        fontFamily: theme.typography.fontFamily.bold,
        fontWeight: '700' as const,
      },
      heavy: {
        fontFamily: theme.typography.fontFamily.bold,
        fontWeight: '800' as const,
      },
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainStack} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
