/**
 * API related TypeScript type definitions
 */

/**
 * Common API error structure
 */
export interface ApiError {
  status: number;
  data: {
    message: string;
  };
}

/**
 * Query parameters for Pokemon list
 */
export interface PokemonListQueryParams {
  limit?: number;
  offset?: number;
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
}
