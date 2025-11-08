// Простая обёртка над AsyncStorage для React Native / Web localStorage
// Типизированный TypeScript-черновик

import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = '@retro_game:';

export const Storage = {
  async get<T>(key: string, fallback?: T): Promise<T | null> {
    try {
      const json = await AsyncStorage.getItem(PREFIX + key);
      return json ? (JSON.parse(json) as T) : (fallback ?? null);
    } catch (e) {
      console.warn('Storage.get error', e);
      return fallback ?? null;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage.set error', e);
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(PREFIX + key);
    } catch (e) {
      console.warn('Storage.remove error', e);
    }
  }
};

export default Storage;