import { Dimensions, StyleSheet } from 'react-native';

import Styles from '~/shared/styles';
import { Theme } from '~/shared/types/types';

const { width: screenWidth } = Dimensions.get('window');

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    modalContent: {
      justifyContent: 'space-between',
      gap: 8,
      width: (screenWidth / 100) * 92,
    },
    btn: {
      backgroundColor: Styles[theme].BgPrimary,
      alignItems: 'center',
      paddingVertical: 12,
    },
    photoBtn: {
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
    },
    libraryBtn: {
      borderTopColor: Styles[theme].TextTertiary,
      borderTopWidth: 1,
      borderBottomColor: Styles[theme].TextTertiary,
      borderBottomWidth: 1,
    },
    deleteBtn: {
      borderBottomLeftRadius: 15,
      borderBottomRightRadius: 15,
    },
    cancelBtn: {
      borderRadius: 15,
    },
    btnText: {
      fontSize: 16,
      fontWeight: '500',
      color: Styles[theme].TextPositive,
    },
    deleteBtnText: {
      fontSize: 16,
      fontWeight: '500',
      color: Styles[theme].TextNegative,
    },
  });
