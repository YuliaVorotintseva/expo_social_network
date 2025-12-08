import { Dimensions, StyleSheet } from 'react-native';

import Styles from '~/shared/styles';
import { Theme } from '~/shared/types/types';

const { width: screenWidth } = Dimensions.get('window');

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    modalContent: {
      justifyContent: 'space-between',
      gap: 8,
      width: (screenWidth / 100) * 92,
    },
    calendar: {
      paddingVertical: 16,
      borderWidth: 1,
      borderRadius: 16,
      backgroundColor: Styles[theme].BgPrimary,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 18,
      marginBottom: 18,
    },
    datepicker: {
      backgroundColor: Styles[theme].BgPrimary,
      color: Styles[theme].TextPrimary,
      width: (screenWidth / 100) * 87,
      height: 190,
    },
    title: {
      fontSize: 13,
      fontWeight: '700',
      color: Styles[theme].TextSecondary,
    },
    confirmBtn: {
      backgroundColor: Styles[theme].BgPrimary,
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
      borderBottomColor: Styles[theme].TextTertiary,
      borderBottomWidth: 1,
      alignItems: 'center',
      paddingVertical: 16,
    },
    confirmBtnText: {
      fontSize: 16,
      fontWeight: '500',
      color: Styles[theme].TextPositive,
    },
    cancelBtn: {
      backgroundColor: Styles[theme].BgPrimary,
      borderBottomLeftRadius: 15,
      borderBottomRightRadius: 15,
      borderTopColor: Styles[theme].TextTertiary,
      alignItems: 'center',
      paddingVertical: 16,
    },
    cancelBtnText: {
      fontSize: 16,
      fontWeight: '500',
      color: Styles[theme].TextNegative,
    },
  });
