import * as Keychain from 'react-native-keychain';

const TOKEN_SERVICE = 'Social_network_Task5_AccessToken';
const USER_ID_SERVICE = 'Social_network_Task5_AccessToken';

export const SecureStorageServiceKeys = {
  TOKEN: 'token',
  USER_ID: 'userId',
};

export type SecureStorageServiceKeysType =
  (typeof SecureStorageServiceKeys)[keyof typeof SecureStorageServiceKeys];

const getService = (key: SecureStorageServiceKeysType) => {
  if (key === SecureStorageServiceKeys.TOKEN) {
    return TOKEN_SERVICE;
  } else if (key === SecureStorageServiceKeys.USER_ID) {
    return USER_ID_SERVICE;
  } else {
    return null;
  }
};

export const SecureStorageService = {
  set: async (
    key: SecureStorageServiceKeysType,
    value: string,
  ): Promise<void> => {
    const service = getService(key);
    try {
      if (service) {
        await Keychain.setGenericPassword(service, value, {
          service: service,
          accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
        });
      } else {
        throw new Error('Invalid key');
      }
    } catch (error: unknown) {
      console.error('Failed to save value: ', error);
      throw error;
    }
  },

  get: async (key: SecureStorageServiceKeysType): Promise<string | null> => {
    const service = getService(key);
    try {
      if (service) {
        const credentials = await Keychain.getGenericPassword({ service });

        if (credentials) {
          return credentials.password;
        }
      } else {
        throw new Error('Invalid key');
      }

      return null;
    } catch (error: unknown) {
      console.error('Failed to retrieve value: ', error);
      return null;
    }
  },

  remove: async (key: SecureStorageServiceKeysType): Promise<void> => {
    const service = getService(key);
    try {
      if (service) {
        await Keychain.resetGenericPassword({ service });
      } else {
        throw new Error('Invalid key');
      }
    } catch (error) {
      console.error('Failed to remove token: ', error);
      throw error;
    }
  },
};
