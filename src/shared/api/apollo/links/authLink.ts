import { setContext } from '@apollo/client/link/context';

import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../../../services/SecureStorageService';

export const authLink = setContext(async (_, { headers }) => {
  const token = await SecureStorageService.get(SecureStorageServiceKeys.TOKEN);
  return {
    headers: {
      ...headers,
      ...(token != null ? { authorization: `Bearer ${token}` } : {}),
    },
  };
});
