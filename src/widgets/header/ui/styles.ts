import { StyleSheet } from 'react-native';

import Styles from '~/shared/styles';

export const getStyles = (theme: 'light' | 'dark') =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 20,
      paddingHorizontal: 16,
      backgroundColor: Styles[theme].BgPrimary,
    },
    headerText: {
      fontSize: 32,
      fontWeight: '500',
      color: Styles[theme].TextPrimary,
    },
    profileBtn: {
      width: 40,
      height: 40,
      justifyContent: 'space-between',
      alignItems: 'center',
      borderRadius: 32,
    },
  });
