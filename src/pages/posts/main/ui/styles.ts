import { StyleSheet } from 'react-native';

import Styles from '~/shared/styles';

export const getStyles = (theme: 'light' | 'dark') =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: Styles[theme].BgPrimary,
    },
    tabs: {
      paddingVertical: 20,
      paddingHorizontal: 16,
    },
  });
