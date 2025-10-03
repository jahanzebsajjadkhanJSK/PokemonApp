/**
 * Redux store configuration
 * Configures store with RTK Query, Redux Persist for offline support
 */

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import API and slices
import { pokemonApi } from './services/pokemonApi';
import pokemonReducer from './slices/pokemonSlice';

/**
 * Redux Persist configuration
 * Persists specific parts of state to AsyncStorage
 */
const persistConfig = {
  key: 'root',
  version: 1,
  storage: AsyncStorage,
  whitelist: ['pokemon'], // Only persist pokemon slice
  blacklist: [pokemonApi.reducerPath], // Don't persist API cache
};

/**
 * Root reducer combining all reducers
 */
const rootReducer = combineReducers({
  pokemon: pokemonReducer,
  [pokemonApi.reducerPath]: pokemonApi.reducer,
});

/**
 * Persisted reducer
 */
const persistedReducer = persistReducer(persistConfig, rootReducer);

/**
 * Configure and create Redux store
 */
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types from redux-persist
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(pokemonApi.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});

/**
 * Create persistor for redux-persist
 */
export const persistor = persistStore(store);

/**
 * Setup RTK Query listeners for refetchOnFocus and refetchOnReconnect
 */
setupListeners(store.dispatch);

/**
 * Export types for TypeScript
 */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
