/**
 * RTK Query API service for Pokemon data
 * Provides auto-caching, auto-refetching, and state management for API calls
 */

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_API_URL } from '@env';
import type {
  PokemonListResponse,
  PokemonDetail,
  PokemonListQueryParams,
} from '../../types';

/**
 * Pokemon API service
 * Handles all Pokemon-related API calls with automatic caching
 */
export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_API_URL,
  }),
  tagTypes: ['Pokemon', 'PokemonList'],
  endpoints: (builder) => ({
    /**
     * Get paginated list of Pokemon
     * @param limit - Number of Pokemon to fetch (default: 20)
     * @param offset - Starting position (default: 0)
     */
    getPokemonList: builder.query<PokemonListResponse, PokemonListQueryParams>({
      query: ({ limit = 20, offset = 0 } = {}) => ({
        url: '/pokemon',
        params: { limit, offset },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.results.map(({ name }) => ({ type: 'PokemonList' as const, id: name })),
              { type: 'PokemonList', id: 'LIST' },
            ]
          : [{ type: 'PokemonList', id: 'LIST' }],
      // Keep unused data in cache for 5 minutes
      keepUnusedDataFor: 300,
    }),

    /**
     * Get detailed information for a specific Pokemon
     * @param idOrName - Pokemon ID (number) or name (string)
     */
    getPokemonDetail: builder.query<PokemonDetail, string | number>({
      query: (idOrName) => `/pokemon/${idOrName}`,
      providesTags: (result, error, id) => [{ type: 'Pokemon', id }],
      // Keep unused data in cache for 10 minutes
      keepUnusedDataFor: 600,
    }),
  }),
});

// Export hooks for usage in components
export const { useGetPokemonListQuery, useGetPokemonDetailQuery, useLazyGetPokemonDetailQuery } =
  pokemonApi;

// Export endpoints for use in tests
export const { getPokemonList, getPokemonDetail } = pokemonApi.endpoints;
