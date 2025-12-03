import * as SecureStore from 'expo-secure-store';

export const SecureStorageServiceKeys = {
  TOKEN: 'token',
  USER_ID: 'userId',
};

export type SecureStorageServiceKeysType =
  (typeof SecureStorageServiceKeys)[keyof typeof SecureStorageServiceKeys];

export const SecureStorageService = {
  set: async (
    key: SecureStorageServiceKeysType,
    value: string,
  ): Promise<void> => {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('Failed to save value:', error);
      throw error;
    }
  },

  get: async (key: SecureStorageServiceKeysType): Promise<string | null> => {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error('Failed to retrieve value:', error);
      return null;
    }
  },

  remove: async (key: SecureStorageServiceKeysType): Promise<void> => {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('Failed to remove value:', error);
      throw error;
    }
  },
};
