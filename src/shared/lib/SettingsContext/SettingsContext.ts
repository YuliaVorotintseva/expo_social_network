import { createContext } from 'react';

interface SettingsContextType {
  isSettingsOpen: boolean;
  setIsSettingsOpen: (value: boolean) => void;
}

export const SettingsContext = createContext<SettingsContextType | null>(null);
