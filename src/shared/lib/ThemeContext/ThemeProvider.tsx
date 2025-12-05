import { useState, useEffect, ReactNode } from 'react';

import { Theme, ThemeContext } from './ThemeContext';
import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '~/shared/services/SecureStorageService';

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const init = async () => {
      const theme = await SecureStorageService.get(
        SecureStorageServiceKeys.THEME,
      );
      if (theme) {
        setTheme(theme as Theme);
      }
    };
    init();
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    await SecureStorageService.set(SecureStorageServiceKeys.THEME, theme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
