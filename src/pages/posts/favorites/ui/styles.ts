import { StyleSheet } from 'react-native';

import Styles from '~/shared/styles';
import { Theme } from '~/shared/types/types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: Styles[theme].BgPrimary,
    },
    noPosts: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
