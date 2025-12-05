import { StyleSheet } from 'react-native';

import Styles from '~/shared/styles';
import { Theme } from '~/shared/types/types';

export const getStyles = (theme: Theme) =>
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
