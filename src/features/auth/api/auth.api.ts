/**
 * Auth API Slice
 * RTK Query endpoints for authentication
 * Uses injectEndpoints pattern as per constitution
 */

import { rootApi } from '@/store/rootApi';
import {
  LoginRequest,
  LoginResponse,
  LogoutResponse,
} from '../types/auth.types';

export const authApi = rootApi.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: credentials => ({
        url: '/api/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),
    logout: builder.mutation<LogoutResponse, void>({
      query: () => ({
        url: '/api/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth', 'User'],
    }),
  }),
  overrideExisting: false,
});

// Export hooks for use in ViewModels only (not in screens directly)
export const { useLoginMutation, useLogoutMutation } = authApi;
