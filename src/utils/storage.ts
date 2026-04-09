import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_PREFIX = '@StudentHub:';

/**
 * Save a value to AsyncStorage
 * @param key string - storage key
 * @param value any - value to store (will be JSON.stringify)
 */
export const storeData = async (key: string, value: any) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(`${STORAGE_PREFIX}${key}`, jsonValue);
  } catch (e) {
    console.error(`Error storing ${key}`, e);
  }
};

/**
 * Get a value from AsyncStorage
 * @param key string - storage key
 * @returns parsed value or null
 */
export const getData = async <T = any>(key: string): Promise<T | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(`${STORAGE_PREFIX}${key}`);
    return jsonValue == null ? null : JSON.parse(jsonValue);
  } catch (e) {
    console.error(`Error reading ${key}`, e);
    return null;
  }
};

/**
 * Remove a value from AsyncStorage
 * @param key string - storage key
 */
export const removeData = async (key: string) => {
  try {
    await AsyncStorage.removeItem(`${STORAGE_PREFIX}${key}`);
  } catch (e) {
    console.error(`Error removing ${key}`, e);
  }
};

/**
 * Clear all keys with the app prefix
 */
export const clearAllData = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const appKeys = keys.filter(k => k.startsWith(STORAGE_PREFIX));
    await AsyncStorage.multiRemove(appKeys);
  } catch (e) {
    console.error('Error clearing AsyncStorage', e);
  }
};