/**
 * Pokemon Redux slice
 * Manages local Pokemon state (favorites, search, cache)
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Pokemon } from '../../types';
import type { RootState } from '../index';

/**
 * Pokemon slice state interface
 */
export interface PokemonState {
  favorites: number[];
  searchQuery: string;
  cachedPokemons: Pokemon[];
  selectedPokemonId: number | null;
}

/**
 * Initial state
 */
const initialState: PokemonState = {
  favorites: [],
  searchQuery: '',
  cachedPokemons: [],
  selectedPokemonId: null,
};

/**
 * Pokemon slice
 */
const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    /**
     * Toggle Pokemon favorite status
     */
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const pokemonId = action.payload;
      const index = state.favorites.indexOf(pokemonId);

      if (index > -1) {
        // Remove from favorites
        state.favorites.splice(index, 1);
      } else {
        // Add to favorites
        state.favorites.push(pokemonId);
      }
    },

    /**
     * Set search query
     */
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },

    /**
     * Clear search query
     */
    clearSearchQuery: (state) => {
      state.searchQuery = '';
    },

    /**
     * Cache Pokemon list for offline access
     */
    setCachedPokemons: (state, action: PayloadAction<Pokemon[]>) => {
      state.cachedPokemons = action.payload;
    },

    /**
     * Set currently selected Pokemon ID
     */
    setSelectedPokemonId: (state, action: PayloadAction<number | null>) => {
      state.selectedPokemonId = action.payload;
    },

    /**
     * Clear all favorites
     */
    clearFavorites: (state) => {
      state.favorites = [];
    },

    /**
     * Reset entire Pokemon state
     */
    resetPokemonState: () => initialState,
  },
});

// Actions
export const {
  toggleFavorite,
  setSearchQuery,
  clearSearchQuery,
  setCachedPokemons,
  setSelectedPokemonId,
  clearFavorites,
  resetPokemonState,
} = pokemonSlice.actions;

// Selectors
export const selectFavorites = (state: RootState) => state.pokemon.favorites;
export const selectSearchQuery = (state: RootState) => state.pokemon.searchQuery;
export const selectCachedPokemons = (state: RootState) => state.pokemon.cachedPokemons;
export const selectSelectedPokemonId = (state: RootState) => state.pokemon.selectedPokemonId;
export const selectIsFavorite = (pokemonId: number) => (state: RootState) =>
  state.pokemon.favorites.includes(pokemonId);

// Reducer
export default pokemonSlice.reducer;
