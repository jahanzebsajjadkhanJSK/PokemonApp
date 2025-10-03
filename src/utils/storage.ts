/**
 * AsyncStorage utility functions
 * Provides a clean interface for persistent storage operations
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Save data to AsyncStorage
 * @param key - Storage key
 * @param value - Value to store (will be JSON stringified)
 * @returns Promise<boolean> - Success status
 */
export const saveData = async <T>(key: string, value: T): Promise<boolean> => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    console.error(`Error saving data for key "${key}":`, error);
    return false;
  }
};

/**
 * Get data from AsyncStorage
 * @param key - Storage key
 * @returns Promise<T | null> - Parsed value or null if not found
 */
export const getData = async <T>(key: string): Promise<T | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error(`Error getting data for key "${key}":`, error);
    return null;
  }
};

/**
 * Remove data from AsyncStorage
 * @param key - Storage key
 * @returns Promise<boolean> - Success status
 */
export const removeData = async (key: string): Promise<boolean> => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing data for key "${key}":`, error);
    return false;
  }
};

/**
 * Clear all data from AsyncStorage
 * @returns Promise<boolean> - Success status
 */
export const clearAll = async (): Promise<boolean> => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing all data:', error);
    return false;
  }
};

/**
 * Get multiple items from AsyncStorage
 * @param keys - Array of storage keys
 * @returns Promise<Record<string, any>> - Object with key-value pairs
 */
export const getMultiple = async (keys: string[]): Promise<Record<string, unknown>> => {
  try {
    const pairs = await AsyncStorage.multiGet(keys);
    const result: Record<string, unknown> = {};

    pairs.forEach(([key, value]) => {
      if (value !== null) {
        try {
          result[key] = JSON.parse(value);
        } catch {
          result[key] = value;
        }
      }
    });

    return result;
  } catch (error) {
    console.error('Error getting multiple items:', error);
    return {};
  }
};
