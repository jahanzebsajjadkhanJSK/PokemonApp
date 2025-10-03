/**
 * Application configuration constants
 */

import { BASE_API_URL } from '@env';

/**
 * API Configuration
 */
export const API_CONFIG = {
  BASE_URL: BASE_API_URL,
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
} as const;

/**
 * Pagination Configuration
 */
export const PAGINATION = {
  ITEMS_PER_PAGE: 20,
  INITIAL_OFFSET: 0,
} as const;

/**
 * Cache Configuration
 */
export const CACHE_CONFIG = {
  POKEMON_LIST_KEY: '@pokemon_list',
  POKEMON_DETAIL_KEY: '@pokemon_detail',
  FAVORITES_KEY: '@pokemon_favorites',
  CACHE_DURATION: 24 * 60 * 60 * 1000, // 24 hours in milliseconds
} as const;

/**
 * App Configuration
 */
export const APP_CONFIG = {
  NAME: 'PokemonApp',
  VERSION: '1.0.0',
} as const;
