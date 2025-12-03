import { StyleSheet, Dimensions } from 'react-native';

import Styles from '~/shared/styles';

const { width: screenWidth } = Dimensions.get('screen');

export const getStyles = (theme: 'light' | 'dark') =>
  StyleSheet.create({
    tabs: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      width: (screenWidth / 100) * 92,
    },
    btn: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Styles[theme].BgSecondary,
      width: '50%',
      borderRadius: 16,
      paddingVertical: 12,
    },
    btnText: {
      color: Styles[theme].TextPrimary,
      fontSize: 18,
    },
    active: {
      backgroundColor: Styles[theme].TextButtonAccentInitial,
    },
    activeBtnText: {
      color: Styles[theme].TextContrast,
    },
  });
