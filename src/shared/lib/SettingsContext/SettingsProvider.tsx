import { FC, ReactNode, useState } from 'react';

import { SettingsContext } from './SettingsContext';

type SettingsProviderProps = {
  children: ReactNode;
};

export const SettingsProvider: FC<SettingsProviderProps> = ({ children }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  const switchIsSettingsOpen = () => {
    setIsSettingsOpen(prev => !prev);
  };

  return (
    <SettingsContext.Provider value={{ isSettingsOpen, switchIsSettingsOpen }}>
      {children}
    </SettingsContext.Provider>
  );
};
