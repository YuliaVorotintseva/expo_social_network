import { createContext } from 'react';

interface SettingsContextType {
  isSettingsOpen: boolean;
  switchIsSettingsOpen: () => void;
}

export const SettingsContext = createContext<SettingsContextType | null>(null);
