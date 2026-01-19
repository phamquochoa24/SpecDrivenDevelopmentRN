/**
 * Redux Store Configuration
 * Central store setup with RTK Query middleware
 */

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { rootApi, apiMiddleware } from './rootApi';

// Import feature slices
import authReducer from '@/features/auth/store/authSlice';
import settingsReducer from '@/features/settings/store/settingsSlice';

const rootReducer = combineReducers({
  // API reducer
  [rootApi.reducerPath]: rootApi.reducer,
  // Feature reducers
  auth: authReducer,
  settings: settingsReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serializable check
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(apiMiddleware),
  devTools: __DEV__,
});

// Enable refetchOnFocus/refetchOnReconnect behaviors
setupListeners(store.dispatch);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
