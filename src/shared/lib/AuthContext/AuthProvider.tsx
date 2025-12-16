import { FC, ReactNode, useEffect, useState } from 'react';

import { AuthContext } from './AuthContext';
import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '~/shared/services/SecureStorageService';

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await SecureStorageService.get(
        SecureStorageServiceKeys.TOKEN,
      ).finally(() => setLoading(false));
      setIsAuthenticated(!!token);
    };
    checkAuth();
  }, []);

  const getToken = async () => {
    const token = await SecureStorageService.get(
      SecureStorageServiceKeys.TOKEN,
    );
    return token;
  };

  const setToken = async (token: string) => {
    await SecureStorageService.set(SecureStorageServiceKeys.TOKEN, token);
  };

  const logout = async () => {
    await SecureStorageService.remove(SecureStorageServiceKeys.TOKEN);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        getToken,
        setToken,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
