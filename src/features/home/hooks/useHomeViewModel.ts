/**
 * Home ViewModel Hook
 * Handles home screen logic
 */

import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout, clearPersistedAuth } from '@/features/auth/store/authSlice';
import { useLogoutMutation } from '@/features/auth/api/auth.api';

interface UseHomeViewModelReturn {
  username: string;
  navigateToSettings: () => void;
  handleLogout: () => Promise<void>;
  isLoggingOut: boolean;
}

export const useHomeViewModel = (): UseHomeViewModelReturn => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const user = useAppSelector(state => state.auth.user);
  const [logoutMutation, { isLoading: isLoggingOut }] = useLogoutMutation();

  const username = user?.username || 'User';

  const navigateToSettings = useCallback(() => {
    navigation.navigate('Settings' as never);
  }, [navigation]);

  const handleLogout = useCallback(async () => {
    try {
      // Call logout API (optional - may fail if token expired)
      await logoutMutation().unwrap();
    } catch (error) {
      // Continue with local logout even if API fails
      console.warn('Logout API call failed:', error);
    } finally {
      // Always clear local state
      await clearPersistedAuth();
      dispatch(logout());
    }
  }, [logoutMutation, dispatch]);

  return {
    username,
    navigateToSettings,
    handleLogout,
    isLoggingOut,
  };
};
