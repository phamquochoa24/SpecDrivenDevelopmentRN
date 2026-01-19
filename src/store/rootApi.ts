/**
 * Root API configuration for RTK Query
 * baseQuery is defined ONCE here and used by all feature APIs via injectEndpoints
 */

import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from 'react-native-config';

const AUTH_TOKEN_KEY = '@auth_token';

// Base query with auth header injection
const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // Get token from AsyncStorage
  let token: string | null = null;
  try {
    token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
  } catch (error) {
    console.error('Failed to get auth token:', error);
  }

  // Create base query with dynamic headers
  const rawBaseQuery = fetchBaseQuery({
    baseUrl: Config.API_BASE_URL,
    prepareHeaders: headers => {
      headers.set('Content-Type', 'application/json');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  });

  const result = await rawBaseQuery(args, api, extraOptions);

  // Handle 401 unauthorized - could trigger logout here
  if (result.error && result.error.status === 401) {
    // TODO: Dispatch logout action or refresh token
    console.warn('Unauthorized request - token may be expired');
  }

  return result;
};

// Root API slice - feature APIs use injectEndpoints to extend this
export const rootApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Auth', 'User', 'Settings'],
  endpoints: () => ({}), // Empty - features inject their own endpoints
});

export const { reducer: apiReducer, middleware: apiMiddleware } = rootApi;
