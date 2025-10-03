/**
 * Unit tests for Pokemon Redux slice
 */

import pokemonReducer, {
  toggleFavorite,
  setSearchQuery,
  clearSearchQuery,
  setCachedPokemons,
  setSelectedPokemonId,
  clearFavorites,
  resetPokemonState,
  PokemonState,
} from '../../src/store/slices/pokemonSlice';

describe('Pokemon Slice', () => {
  const initialState: PokemonState = {
    favorites: [],
    searchQuery: '',
    cachedPokemons: [],
    selectedPokemonId: null,
  };

  it('should return initial state', () => {
    expect(pokemonReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  describe('toggleFavorite', () => {
    it('should add Pokemon to favorites', () => {
      const state = pokemonReducer(initialState, toggleFavorite(25));
      expect(state.favorites).toContain(25);
    });

    it('should remove Pokemon from favorites if already favorited', () => {
      const stateWithFavorite = { ...initialState, favorites: [25] };
      const state = pokemonReducer(stateWithFavorite, toggleFavorite(25));
      expect(state.favorites).not.toContain(25);
    });
  });

  describe('setSearchQuery', () => {
    it('should set search query', () => {
      const state = pokemonReducer(initialState, setSearchQuery('pikachu'));
      expect(state.searchQuery).toBe('pikachu');
    });
  });

  describe('clearSearchQuery', () => {
    it('should clear search query', () => {
      const stateWithQuery = { ...initialState, searchQuery: 'pikachu' };
      const state = pokemonReducer(stateWithQuery, clearSearchQuery());
      expect(state.searchQuery).toBe('');
    });
  });

  describe('setCachedPokemons', () => {
    it('should cache Pokemon list', () => {
      const pokemons = [{ name: 'pikachu', url: 'url1' }];
      const state = pokemonReducer(initialState, setCachedPokemons(pokemons));
      expect(state.cachedPokemons).toEqual(pokemons);
    });
  });

  describe('setSelectedPokemonId', () => {
    it('should set selected Pokemon ID', () => {
      const state = pokemonReducer(initialState, setSelectedPokemonId(25));
      expect(state.selectedPokemonId).toBe(25);
    });
  });

  describe('clearFavorites', () => {
    it('should clear all favorites', () => {
      const stateWithFavorites = { ...initialState, favorites: [1, 25, 150] };
      const state = pokemonReducer(stateWithFavorites, clearFavorites());
      expect(state.favorites).toEqual([]);
    });
  });

  describe('resetPokemonState', () => {
    it('should reset to initial state', () => {
      const modifiedState: PokemonState = {
        favorites: [1, 25],
        searchQuery: 'test',
        cachedPokemons: [{ name: 'test', url: 'url' }],
        selectedPokemonId: 25,
      };
      const state = pokemonReducer(modifiedState, resetPokemonState());
      expect(state).toEqual(initialState);
    });
  });
});
