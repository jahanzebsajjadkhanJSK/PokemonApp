/**
 * Component tests for LoadingSpinner
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { LoadingSpinner } from '../../src/components/common/LoadingSpinner';

describe('LoadingSpinner', () => {
  it('should render with default message', () => {
    const { getByText } = render(<LoadingSpinner />);
    expect(getByText('Loading...')).toBeTruthy();
  });

  it('should render with custom message', () => {
    const { getByText } = render(<LoadingSpinner message="Loading Pokemon..." />);
    expect(getByText('Loading Pokemon...')).toBeTruthy();
  });

  it('should render ActivityIndicator', () => {
    const { getByTestId, UNSAFE_root } = render(<LoadingSpinner />);
    const activityIndicator = UNSAFE_root.findAllByType('ActivityIndicator');
    expect(activityIndicator.length).toBeGreaterThan(0);
  });
});
