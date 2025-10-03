/**
 * Unit tests for helper utilities
 */

import {
  capitalizeFirstLetter,
  formatPokemonId,
  getPokemonIdFromUrl,
  formatWeight,
  formatHeight,
  formatStatName,
  isEmpty,
} from '../../src/utils/helpers';

describe('Helper Utilities', () => {
  describe('capitalizeFirstLetter', () => {
    it('should capitalize first letter of a string', () => {
      expect(capitalizeFirstLetter('pikachu')).toBe('Pikachu');
      expect(capitalizeFirstLetter('BULBASAUR')).toBe('BULBASAUR');
    });

    it('should handle empty string', () => {
      expect(capitalizeFirstLetter('')).toBe('');
    });
  });

  describe('formatPokemonId', () => {
    it('should format Pokemon ID with leading zeros', () => {
      expect(formatPokemonId(1)).toBe('#001');
      expect(formatPokemonId(25)).toBe('#025');
      expect(formatPokemonId(150)).toBe('#150');
    });
  });

  describe('getPokemonIdFromUrl', () => {
    it('should extract Pokemon ID from URL', () => {
      expect(getPokemonIdFromUrl('https://pokeapi.co/api/v2/pokemon/25/')).toBe(25);
      expect(getPokemonIdFromUrl('https://pokeapi.co/api/v2/pokemon/1/')).toBe(1);
    });
  });

  describe('formatWeight', () => {
    it('should convert hectograms to kilograms', () => {
      expect(formatWeight(69)).toBe('6.9 kg');
      expect(formatWeight(10)).toBe('1.0 kg');
    });
  });

  describe('formatHeight', () => {
    it('should convert decimeters to meters', () => {
      expect(formatHeight(7)).toBe('0.7 m');
      expect(formatHeight(10)).toBe('1.0 m');
    });
  });

  describe('formatStatName', () => {
    it('should format stat names correctly', () => {
      expect(formatStatName('special-attack')).toBe('Special Attack');
      expect(formatStatName('hp')).toBe('Hp');
    });
  });

  describe('isEmpty', () => {
    it('should return true for empty/null/undefined strings', () => {
      expect(isEmpty('')).toBe(true);
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
      expect(isEmpty('   ')).toBe(true);
    });

    it('should return false for non-empty strings', () => {
      expect(isEmpty('hello')).toBe(false);
      expect(isEmpty(' hello ')).toBe(false);
    });
  });
});
