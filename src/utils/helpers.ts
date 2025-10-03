/**
 * General utility helper functions
 */

/**
 * Capitalize first letter of a string
 * @param str - Input string
 * @returns Capitalized string
 */
export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Format Pokemon ID with leading zeros
 * @param id - Pokemon ID number
 * @returns Formatted ID string (e.g., #001, #025, #150)
 */
export const formatPokemonId = (id: number): string => {
  return `#${id.toString().padStart(3, '0')}`;
};

/**
 * Extract Pokemon ID from API URL
 * @param url - Pokemon API URL (e.g., https://pokeapi.co/api/v2/pokemon/25/)
 * @returns Pokemon ID number
 */
export const getPokemonIdFromUrl = (url: string): number => {
  const parts = url.split('/').filter(Boolean);
  const id = parts[parts.length - 1];
  return parseInt(id, 10);
};

/**
 * Format Pokemon weight from hectograms to kilograms
 * @param weight - Weight in hectograms
 * @returns Formatted weight string (e.g., "6.9 kg")
 */
export const formatWeight = (weight: number): string => {
  return `${(weight / 10).toFixed(1)} kg`;
};

/**
 * Format Pokemon height from decimeters to meters
 * @param height - Height in decimeters
 * @returns Formatted height string (e.g., "0.7 m")
 */
export const formatHeight = (height: number): string => {
  return `${(height / 10).toFixed(1)} m`;
};

/**
 * Format stat name for display
 * @param statName - Raw stat name from API (e.g., "special-attack")
 * @returns Formatted stat name (e.g., "Special Attack")
 */
export const formatStatName = (statName: string): string => {
  return statName
    .split('-')
    .map((word) => capitalizeFirstLetter(word))
    .join(' ');
};

/**
 * Get stat color based on stat name
 * @param statName - Stat name
 * @returns Color hex code
 */
export const getStatColor = (statName: string): string => {
  const colorMap: Record<string, string> = {
    hp: '#FF5959',
    attack: '#F5AC78',
    defense: '#FAE078',
    'special-attack': '#9DB7F5',
    'special-defense': '#A7DB8D',
    speed: '#FA92B2',
  };

  return colorMap[statName] || '#A8A8A8';
};

/**
 * Debounce function - delays execution until after specified time
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Check if string is empty or only whitespace
 * @param str - Input string
 * @returns Boolean indicating if string is empty
 */
export const isEmpty = (str: string | null | undefined): boolean => {
  return !str || str.trim().length === 0;
};

/**
 * Safely parse JSON with fallback
 * @param json - JSON string
 * @param fallback - Fallback value if parsing fails
 * @returns Parsed object or fallback
 */
export const safeJsonParse = <T>(json: string, fallback: T): T => {
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
};
