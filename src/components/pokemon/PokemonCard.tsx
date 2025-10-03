/**
 * Pokemon Card Component
 * Displays Pokemon info in a card format for list view
 */

import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '@constants/index';
import { formatPokemonId, capitalizeFirstLetter } from '@utils/helpers';

interface PokemonCardProps {
  id: number;
  name: string;
  imageUrl: string;
  types?: string[];
  onPress: () => void;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({
  id,
  name,
  imageUrl,
  types = [],
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.id}>{formatPokemonId(id)}</Text>
        <Text style={styles.name}>{capitalizeFirstLetter(name)}</Text>
        {types.length > 0 && (
          <View style={styles.typesContainer}>
            {types.map((type) => (
              <View key={type} style={[styles.typeBadge, { backgroundColor: getTypeColor(type) }]}>
                <Text style={styles.typeText}>{capitalizeFirstLetter(type)}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const getTypeColor = (type: string): string => {
  const typeColors: Record<string, string> = COLORS.types;
  return typeColors[type.toLowerCase() as keyof typeof typeColors] || COLORS.textSecondary;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageContainer: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.backgroundTertiary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
  },
  id: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textTertiary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  name: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.text,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    marginTop: 4,
  },
  typesContainer: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 6,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
  },
});
