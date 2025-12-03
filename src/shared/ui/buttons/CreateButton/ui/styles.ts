import { StyleSheet } from 'react-native';

import Styles from '~/shared/styles';

export const getStyles = (theme: 'light' | 'dark') =>
  StyleSheet.create({
    content: {
      position: 'absolute',
      right: 16,
      bottom: 32,
      backgroundColor: Styles[theme].PrimaryInitial,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 32,
      height: 56,
      width: 56,
    },
  });
