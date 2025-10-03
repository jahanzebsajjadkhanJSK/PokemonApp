/**
 * Component tests for ErrorView
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ErrorView } from '../../src/components/common/ErrorView';

describe('ErrorView', () => {
  it('should render with default message', () => {
    const { getByText } = render(<ErrorView />);
    expect(getByText('Something went wrong. Please try again.')).toBeTruthy();
  });

  it('should render with custom message', () => {
    const { getByText } = render(<ErrorView message="Custom error message" />);
    expect(getByText('Custom error message')).toBeTruthy();
  });

  it('should call onRetry when retry button is pressed', () => {
    const mockRetry = jest.fn();
    const { getByText } = render(<ErrorView onRetry={mockRetry} />);

    fireEvent.press(getByText('Retry'));
    expect(mockRetry).toHaveBeenCalledTimes(1);
  });

  it('should not show retry button when showRetry is false', () => {
    const { queryByText } = render(<ErrorView showRetry={false} />);
    expect(queryByText('Retry')).toBeNull();
  });
});
