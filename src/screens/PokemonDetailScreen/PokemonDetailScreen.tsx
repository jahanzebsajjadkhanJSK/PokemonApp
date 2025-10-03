/**
 * Pokemon Detail Screen
 * Displays detailed information about a specific Pokemon
 */

import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { PokemonDetailRouteProp } from '../../types/navigation.types';
import { useGetPokemonDetailQuery } from '@store/services/pokemonApi';
import {
  LoadingSpinner,
  ErrorView,
  PokemonTypeChip,
  PokemonStats,
} from '@components/index';
import { COLORS, TYPOGRAPHY } from '@constants/index';
import {
  formatPokemonId,
  capitalizeFirstLetter,
  formatHeight,
  formatWeight,
} from '@utils/helpers';

const PokemonDetailScreen: React.FC = () => {
  const route = useRoute<PokemonDetailRouteProp>();
  const { pokemonId } = route.params;

  const { data: pokemon, isLoading, isError, error, refetch } = useGetPokemonDetailQuery(pokemonId);

  // Loading state
  if (isLoading) {
    return <LoadingSpinner message="Loading Pokemon details..." />;
  }

  // Error state
  if (isError || !pokemon) {
    return (
      <ErrorView
        message={`Failed to load Pokemon details: ${error}`}
        onRetry={refetch}
      />
    );
  }

  const imageUrl = pokemon.sprites.other['official-artwork'].front_default;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Pokemon Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
      </View>

      {/* Pokemon Info */}
      <View style={styles.infoContainer}>
        {/* ID and Name */}
        <View style={styles.header}>
          <Text style={styles.id}>{formatPokemonId(pokemon.id)}</Text>
          <Text style={styles.name}>{capitalizeFirstLetter(pokemon.name)}</Text>
        </View>

        {/* Types */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Types</Text>
          <View style={styles.typesContainer}>
            {pokemon.types.map((typeInfo) => (
              <PokemonTypeChip key={typeInfo.type.name} type={typeInfo.type.name} />
            ))}
          </View>
        </View>

        {/* Physical Attributes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Physical Attributes</Text>
          <View style={styles.attributesRow}>
            <View style={styles.attributeBox}>
              <Text style={styles.attributeLabel}>Height</Text>
              <Text style={styles.attributeValue}>{formatHeight(pokemon.height)}</Text>
            </View>
            <View style={styles.attributeBox}>
              <Text style={styles.attributeLabel}>Weight</Text>
              <Text style={styles.attributeValue}>{formatWeight(pokemon.weight)}</Text>
            </View>
          </View>
        </View>

        {/* Abilities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Abilities</Text>
          <View style={styles.abilitiesContainer}>
            {pokemon.abilities.map((abilityInfo) => (
              <View key={abilityInfo.ability.name} style={styles.abilityChip}>
                <Text style={styles.abilityText}>
                  {capitalizeFirstLetter(abilityInfo.ability.name.replace('-', ' '))}
                  {abilityInfo.is_hidden && ' (Hidden)'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Stats */}
        <View style={styles.section}>
          <PokemonStats stats={pokemon.stats} />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    paddingBottom: 32,
  },
  imageContainer: {
    backgroundColor: COLORS.backgroundTertiary,
    alignItems: 'center',
    paddingVertical: 32,
  },
  image: {
    width: 200,
    height: 200,
  },
  infoContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  id: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textTertiary,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
  },
  name: {
    fontSize: TYPOGRAPHY.fontSize.xxxl,
    color: COLORS.text,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text,
    marginBottom: 12,
  },
  typesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  attributesRow: {
    flexDirection: 'row',
    gap: 16,
  },
  attributeBox: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  attributeLabel: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  attributeValue: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text,
  },
  abilitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  abilityChip: {
    backgroundColor: COLORS.backgroundSecondary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  abilityText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
});

export default PokemonDetailScreen;
