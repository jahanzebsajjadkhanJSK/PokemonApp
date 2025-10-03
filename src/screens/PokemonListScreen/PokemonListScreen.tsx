/**
 * Pokemon List Screen
 * Displays paginated list of Pokemon with search functionality
 */

import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  TextInput,
  StyleSheet,
  RefreshControl,
  Text,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { PokemonListNavigationProp } from '../../types/navigation.types';
import { useGetPokemonListQuery, useGetPokemonDetailQuery } from '@store/services/pokemonApi';
import { LoadingSpinner, ErrorView, EmptyState, PokemonCard } from '@components/index';
import { COLORS, TYPOGRAPHY, PAGINATION } from '@constants/index';
import { getPokemonIdFromUrl } from '@utils/helpers';
import { useDebounce } from '@hooks/index';

const PokemonListScreen: React.FC = () => {
  const navigation = useNavigation<PokemonListNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [offset, setOffset] = useState(0);
  const [allPokemons, setAllPokemons] = useState<Array<{ name: string; url: string }>>([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  // Fetch Pokemon list
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetPokemonListQuery({
    limit: PAGINATION.ITEMS_PER_PAGE,
    offset,
  });

  // Update all pokemons when new data arrives
  React.useEffect(() => {
    if (data?.results) {
      setAllPokemons((prev) => {
        // If offset is 0, replace (refresh scenario)
        if (offset === 0) {
          return data.results;
        }
        // Otherwise, append new items and avoid duplicates
        const existingNames = new Set(prev.map((p) => p.name));
        const newItems = data.results.filter((p) => !existingNames.has(p.name));
        return [...prev, ...newItems];
      });
      setIsLoadingMore(false);
    }
  }, [data, offset]);

  // Filter Pokemon based on search query
  const filteredPokemons = useMemo(() => {
    if (allPokemons.length === 0) return [];
    if (!debouncedSearch) return allPokemons;

    return allPokemons.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [allPokemons, debouncedSearch]);

  // Handle Pokemon card press
  const handlePokemonPress = useCallback(
    (pokemonUrl: string, pokemonName: string) => {
      const pokemonId = getPokemonIdFromUrl(pokemonUrl);
      navigation.navigate('PokemonDetail', {
        pokemonId,
        pokemonName,
      });
    },
    [navigation]
  );

  // Handle load more
  const handleLoadMore = useCallback(() => {
    // Don't load more if:
    // 1. Already loading
    // 2. No next page
    // 3. Search is active
    if (isLoadingMore || isFetching || !data?.next || debouncedSearch) {
      return;
    }

    setIsLoadingMore(true);
    setOffset((prev) => prev + PAGINATION.ITEMS_PER_PAGE);
  }, [data?.next, isFetching, isLoadingMore, debouncedSearch]);

  // Handle refresh
  const handleRefresh = useCallback(() => {
    setOffset(0);
    setAllPokemons([]);
    refetch();
  }, [refetch]);

  // Render Pokemon card
  const renderPokemonCard = useCallback(
    ({ item }: { item: { name: string; url: string } }) => {
      const pokemonId = getPokemonIdFromUrl(item.url);
      const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

      return (
        <PokemonCard
          id={pokemonId}
          name={item.name}
          imageUrl={imageUrl}
          onPress={() => handlePokemonPress(item.url, item.name)}
        />
      );
    },
    [handlePokemonPress]
  );

  // Loading state
  if (isLoading && !data) {
    return <LoadingSpinner message="Loading Pokemon..." />;
  }

  // Error state
  if (isError) {
    return (
      <ErrorView
        message={`Failed to load Pokemon: ${error}`}
        onRetry={refetch}
      />
    );
  }

  // Empty state
  if (filteredPokemons.length === 0) {
    return (
      <View style={styles.container}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search Pokemon..."
          placeholderTextColor={COLORS.placeholder}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <EmptyState
          message={
            searchQuery
              ? `No Pokemon found for "${searchQuery}"`
              : 'No Pokemon available'
          }
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search Pokemon..."
        placeholderTextColor={COLORS.placeholder}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <FlatList
        data={filteredPokemons}
        keyExtractor={(item) => item.name}
        renderItem={renderPokemonCard}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && offset === 0}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        ListFooterComponent={
          isLoadingMore && !debouncedSearch ? (
            <View style={styles.footer}>
              <Text style={styles.footerText}>Loading more...</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchInput: {
    backgroundColor: COLORS.backgroundSecondary,
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
  },
});

export default PokemonListScreen;
