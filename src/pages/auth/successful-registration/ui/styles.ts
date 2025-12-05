import { Dimensions, StyleSheet } from 'react-native';

import Styles from '~/shared/styles';
import { Theme } from '~/shared/types/types';

const { width: screenWidth } = Dimensions.get('window');

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingBottom: 40,
      backgroundColor: Styles[theme].BgPrimary,
    },
    content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 20,
    },
    startBtn: {
      width: (screenWidth / 100) * 87,
      height: 54,
      borderRadius: 50,
      backgroundColor: Styles[theme].PrimaryInitial,
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
    },
    startBtnText: {
      color: Styles[theme].TextAccent,
    },
  });
