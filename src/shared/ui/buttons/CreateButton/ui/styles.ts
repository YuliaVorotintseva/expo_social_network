import { StyleSheet } from 'react-native';

import Styles from '~/shared/styles';

export const getStyles = (theme: 'light' | 'dark') =>
  StyleSheet.create({
    link: {
      position: 'absolute',
      right: 16,
      bottom: 32,
      height: 56,
      width: 56,
      borderRadius: 32,
      alignItems: 'center',
      alignContent: 'center',
      backgroundColor: Styles[theme].TextButtonAccentInitial,
    },
  });
