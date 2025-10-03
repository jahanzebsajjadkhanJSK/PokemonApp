/**
 * Pokemon Stats Component
 * Displays Pokemon stats with progress bars
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '@constants/index';
import { formatStatName, getStatColor } from '@utils/helpers';
import type { PokemonStat } from '../../types';

interface PokemonStatsProps {
  stats: PokemonStat[];
}

export const PokemonStats: React.FC<PokemonStatsProps> = ({ stats }) => {
  const maxStat = 255; // Maximum possible stat value

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Base Stats</Text>
      {stats.map((stat) => {
        const statName = stat.stat.name;
        const statValue = stat.base_stat;
        const percentage = (statValue / maxStat) * 100;
        const barColor = getStatColor(statName);

        return (
          <View key={statName} style={styles.statRow}>
            <Text style={styles.statName}>{formatStatName(statName)}</Text>
            <View style={styles.statBarContainer}>
              <View style={[styles.statBar, { width: `${percentage}%`, backgroundColor: barColor }]} />
            </View>
            <Text style={styles.statValue}>{statValue}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text,
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statName: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    width: 120,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  statBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.backgroundTertiary,
    borderRadius: 4,
    marginHorizontal: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statBar: {
    height: '100%',
    borderRadius: 4,
  },
  statValue: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    width: 40,
    textAlign: 'right',
  },
});
