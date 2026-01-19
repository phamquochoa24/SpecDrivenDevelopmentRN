/**
 * Splash ViewModel Hook
 * Handles splash screen logic: check auth status and navigate
 */

import { useEffect, useState, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loadPersistedAuth, restoreAuth, setLoading } from '../store/authSlice';

interface UseSplashViewModelReturn {
  isLoading: boolean;
  checkAuthStatus: () => Promise<void>;
}

export const useSplashViewModel = (): UseSplashViewModelReturn => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const isLoading = useAppSelector(state => state.auth.isLoading);
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
  const [hasChecked, setHasChecked] = useState(false);

  const checkAuthStatus = useCallback(async (): Promise<void> => {
    dispatch(setLoading(true));
    try {
      const authData = await loadPersistedAuth();
      dispatch(restoreAuth(authData));
    } catch (error) {
      console.error('Failed to check auth status:', error);
      dispatch(setLoading(false));
    }
    setHasChecked(true);
  }, [dispatch]);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  // Navigate after auth check is complete
  useEffect(() => {
    if (hasChecked && !isLoading) {
      if (isAuthenticated) {
        // Navigate to Main stack - this will be handled by RootNavigator
        // Just need to ensure isAuthenticated is properly set
      } else {
        // Navigate to Login
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' as never }],
        });
      }
    }
  }, [hasChecked, isLoading, isAuthenticated, navigation]);

  return {
    isLoading,
    checkAuthStatus,
  };
};
