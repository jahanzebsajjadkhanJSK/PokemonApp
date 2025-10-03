/**
 * Application color palette
 */

export const COLORS = {
  // Primary Colors
  primary: '#DC0A2D',
  primaryDark: '#B00020',
  primaryLight: '#FF6B6B',

  // Background Colors
  background: '#000000',
  backgroundSecondary: '#1A1A1A',
  backgroundTertiary: '#2A2A2A',

  // Text Colors
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textTertiary: '#808080',
  textInverse: '#000000',

  // Pokemon Type Colors
  types: {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  },

  // Status Colors
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',

  // UI Colors
  border: '#333333',
  shadow: '#000000',
  disabled: '#4A4A4A',
  placeholder: '#666666',

  // Stat Colors
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  specialAttack: '#9DB7F5',
  specialDefense: '#A7DB8D',
  speed: '#FA92B2',
} as const;

export type ColorKey = keyof typeof COLORS;
export type TypeColor = keyof typeof COLORS.types;
