/**
 * Component tests for PokemonCard
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { PokemonCard } from '../../src/components/pokemon/PokemonCard';

describe('PokemonCard', () => {
  const mockOnPress = jest.fn();

  const defaultProps = {
    id: 25,
    name: 'pikachu',
    imageUrl: 'https://example.com/pikachu.png',
    types: ['electric'],
    onPress: mockOnPress,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', () => {
    const { getByText } = render(<PokemonCard {...defaultProps} />);

    expect(getByText('Pikachu')).toBeTruthy();
    expect(getByText('#025')).toBeTruthy();
    expect(getByText('Electric')).toBeTruthy();
  });

  it('should call onPress when pressed', () => {
    const { getByText } = render(<PokemonCard {...defaultProps} />);

    fireEvent.press(getByText('Pikachu'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should render without types', () => {
    const { getByText, queryByText } = render(
      <PokemonCard {...defaultProps} types={[]} />
    );

    expect(getByText('Pikachu')).toBeTruthy();
    expect(queryByText('Electric')).toBeNull();
  });

  it('should render multiple types', () => {
    const { getByText } = render(
      <PokemonCard {...defaultProps} types={['electric', 'fairy']} />
    );

    expect(getByText('Electric')).toBeTruthy();
    expect(getByText('Fairy')).toBeTruthy();
  });
});
