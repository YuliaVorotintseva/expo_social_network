import { createContext } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  switchIsAuthenticated: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
