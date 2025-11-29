import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../../services/SecureStorageService';

export const getHeaders = async () => {
  const token = await SecureStorageService.get(SecureStorageServiceKeys.TOKEN);

  const headers: Record<string, string> = {};

  if (token != null) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};
