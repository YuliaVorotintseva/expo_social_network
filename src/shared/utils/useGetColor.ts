import { useTheme } from '../lib/ThemeContext/useTheme';
import Styles from '../styles';

export const useGetColor = () => {
  const { theme } = useTheme();
  return {
    contrast: Styles[theme].IconContrast,
    primary: Styles[theme].IconPrimary,
    tertiary: Styles[theme].IconTertiary,
    active: Styles[theme].IconAccent,
    inactive: Styles[theme].IconSecondary,
    error: Styles[theme].IconNegative,
  };
};
