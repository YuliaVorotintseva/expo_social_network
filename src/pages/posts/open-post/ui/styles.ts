import { StyleSheet, Dimensions } from 'react-native';

import Styles from '~/shared/styles';
import { Theme } from '~/shared/types/types';

const { width: screenWidth } = Dimensions.get('screen');

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    content: {
      flex: 1,
      width: screenWidth,
      backgroundColor: Styles[theme].BgPrimary,
      paddingHorizontal: 16,
    },
    header: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 20,
    },
    text: {
      color: Styles[theme].TextPrimary,
    },
    main: {
      justifyContent: 'center',
      alignItems: 'center',
      gap: 20,
    },
    createdAt: {
      alignSelf: 'center',
      color: Styles[theme].TextSecondary,
      fontSize: 14,
      marginBottom: 8,
    },
    img: {
      marginTop: 8,
      marginBottom: 20,
      borderRadius: 17,
      width: (screenWidth / 100) * 92,
      height: 226,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
    },
    userInfo: {
      flexDirection: 'row',
      gap: 8,
    },
    userName: {
      color: Styles[theme].TextSecondary,
    },
    btns: {
      flexDirection: 'row',
      gap: 12,
    },
    avatar: {
      width: 24,
      height: 24,
      borderRadius: 20,
    },
  });
