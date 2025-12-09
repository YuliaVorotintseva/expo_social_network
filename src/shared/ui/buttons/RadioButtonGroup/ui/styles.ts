import { StyleSheet } from 'react-native';
import Styles from '~/shared/styles';

import { Theme } from '~/shared/types/types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { gap: 16 },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      color: Styles[theme].PrimaryPressed,
    },
    label: {
      fontSize: 16,
      color: Styles[theme].TextPrimary,
    },
  });
