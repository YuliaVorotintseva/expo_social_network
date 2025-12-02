import { FC, ReactNode, useState } from 'react';

import { SettingsContext } from './SettingsContext';

type SettingsProviderProps = {
  children: ReactNode;
};

export const SettingsProvider: FC<SettingsProviderProps> = ({ children }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  return (
    <SettingsContext.Provider value={{ isSettingsOpen, setIsSettingsOpen }}>
      {children}
    </SettingsContext.Provider>
  );
};
