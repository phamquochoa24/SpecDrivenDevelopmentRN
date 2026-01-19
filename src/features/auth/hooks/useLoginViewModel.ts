/**
 * Login ViewModel Hook
 * Handles login form logic and API calls
 * RTK Query hooks are used HERE, not in the screen
 */

import { useCallback } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { useLoginMutation } from '../api/auth.api';
import { setCredentials, persistAuth, setError } from '../store/authSlice';
import { LoginRequest } from '../types/auth.types';

interface UseLoginViewModelReturn {
  login: (data: LoginRequest) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
}

export const useLoginViewModel = (): UseLoginViewModelReturn => {
  const dispatch = useAppDispatch();
  const [loginMutation, { isLoading, error: queryError }] = useLoginMutation();

  const login = useCallback(
    async (data: LoginRequest): Promise<boolean> => {
      try {
        const result = await loginMutation(data).unwrap();

        // Persist auth to AsyncStorage
        await persistAuth(result);

        // Update Redux state
        dispatch(setCredentials(result));

        return true;
      } catch (err: any) {
        const errorMessage =
          err?.data?.message || err?.message || 'Login failed';
        dispatch(setError(errorMessage));
        return false;
      }
    },
    [loginMutation, dispatch],
  );

  // Extract error message
  const error = queryError
    ? 'status' in queryError
      ? (queryError.data as any)?.message || 'Login failed'
      : queryError.message || 'Login failed'
    : null;

  return {
    login,
    isLoading,
    error,
  };
};
