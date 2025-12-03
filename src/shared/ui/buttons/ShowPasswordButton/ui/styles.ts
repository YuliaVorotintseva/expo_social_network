import { StyleSheet } from 'react-native';

import Styles from '~/shared/styles';

export const getStyles = (theme: 'light' | 'dark') =>
  StyleSheet.create({
    container: {
      position: 'absolute',
      top: 12,
      right: 0,
    },
    content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      width: 20,
      height: 20,
      backgroundColor: Styles[theme].BgPrimary,
    },
  });
