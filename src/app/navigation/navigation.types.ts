/**
 * Navigation type definitions
 * Defines all navigation param lists for type-safe navigation
 */

import { NavigatorScreenParams } from '@react-navigation/native';

// Auth Stack screens (unauthenticated)
export type AuthStackParamList = {
  Splash: undefined;
  Login: undefined;
};

// Main Stack screens (authenticated)
export type MainStackParamList = {
  Home: undefined;
  Settings: undefined;
};

// Root Stack combining auth and main
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainStackParamList>;
};

// Helper type for screen props
export type AuthStackScreenProps<T extends keyof AuthStackParamList> = {
  route: { params: AuthStackParamList[T] };
  navigation: any; // Simplified for now
};

export type MainStackScreenProps<T extends keyof MainStackParamList> = {
  route: { params: MainStackParamList[T] };
  navigation: any; // Simplified for now
};

// Declaration merging for useNavigation hook
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
