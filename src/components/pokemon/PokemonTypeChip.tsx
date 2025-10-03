/**
 * Pokemon Type Chip Component
 * Displays Pokemon type badge with color coding
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '@constants/index';
import { capitalizeFirstLetter } from '@utils/helpers';

interface PokemonTypeChipProps {
  type: string;
}

export const PokemonTypeChip: React.FC<PokemonTypeChipProps> = ({ type }) => {
  const backgroundColor = getTypeColor(type);

  return (
    <View style={[styles.chip, { backgroundColor }]}>
      <Text style={styles.text}>{capitalizeFirstLetter(type)}</Text>
    </View>
  );
};

const getTypeColor = (type: string): string => {
  const typeColors: Record<string, string> = COLORS.types;
  return typeColors[type.toLowerCase() as keyof typeof typeColors] || COLORS.textSecondary;
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  text: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
  },
});
