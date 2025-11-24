import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../../services/SecureStorageService';

export const getHeaders = async (contentType: string = 'application/json') => {
  const token = await SecureStorageService.get(SecureStorageServiceKeys.TOKEN);

  const headers: Record<string, string> = {
    'Content-Type': contentType,
    Accept: 'application/json',
  };

  if (token != null) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};
