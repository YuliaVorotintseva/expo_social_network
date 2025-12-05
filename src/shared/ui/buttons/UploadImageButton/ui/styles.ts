import { StyleSheet } from 'react-native';

import Styles from '~/shared/styles';
import { Theme } from '~/shared/types/types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    content: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      backgroundColor: Styles[theme].SecondaryPressed,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
      height: 38,
      width: 38,
    },
  });
