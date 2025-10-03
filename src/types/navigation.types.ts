/**
 * Navigation related TypeScript type definitions
 */

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

/**
 * Root Stack Parameter List
 * Defines all screens and their params
 */
export type RootStackParamList = {
  PokemonList: undefined;
  PokemonDetail: {
    pokemonId: number;
    pokemonName: string;
  };
};

/**
 * Screen names as constants
 */
export const ScreenNames = {
  POKEMON_LIST: 'PokemonList' as const,
  POKEMON_DETAIL: 'PokemonDetail' as const,
};

/**
 * Navigation prop types for each screen
 */
export type PokemonListNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'PokemonList'
>;

export type PokemonDetailNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'PokemonDetail'
>;

/**
 * Route prop types for each screen
 */
export type PokemonListRouteProp = RouteProp<RootStackParamList, 'PokemonList'>;

export type PokemonDetailRouteProp = RouteProp<RootStackParamList, 'PokemonDetail'>;
