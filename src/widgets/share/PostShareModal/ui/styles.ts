import { StyleSheet, Dimensions } from 'react-native';

import Styles from '~/shared/styles';
import { Theme } from '~/shared/types/types';

const { width: screenWidth } = Dimensions.get('window');

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: Styles[theme].BgPrimary,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 16,
      borderBottomColor: Styles[theme].BgTertiary,
      borderBottomWidth: 1,
    },
    titleContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    titleIcon: {
      fontSize: 24,
      backgroundColor: Styles[theme].BgTertiary,
      borderRadius: 4,
      width: 40,
      height: 40,
      marginRight: 8,
      marginLeft: 16,
      textAlign: 'center',
      color: Styles[theme].TextPrimary,
    },
    titleText: {
      fontSize: 16,
      fontWeight: '600',
      color: Styles[theme].TextPrimary,
    },
    closeBtn: {
      width: 29,
      height: 29,
      borderRadius: 20,
      marginRight: 24,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Styles[theme].BgTertiary,
    },
    contactsRow: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      flexWrap: 'wrap',
      marginTop: 20,
      marginBottom: 14,
    },
    contactItem: {
      alignItems: 'center',
    },
    avatar: {
      width: 65,
      height: 65,
      borderRadius: 50,
      marginBottom: 5,
    },
    discord: {
      position: 'absolute',
      right: 0,
      bottom: 0,
    },
    contactName: {
      fontSize: 12,
      textAlign: 'center',
      color: Styles[theme].TextPrimary,
    },
    socialAppsRow: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      flexWrap: 'wrap',
      borderTopColor: Styles[theme].BgTertiary,
      borderTopWidth: 1,
      paddingTop: 20,
      paddingBottom: 14,
    },
    socialAppItem: {
      alignItems: 'center',
      marginHorizontal: 10,
      marginBottom: 15,
    },
    appIcon: {
      width: 60,
      height: 60,
      marginBottom: 5,
    },
    appName: {
      fontSize: 12,
      textAlign: 'center',
      color: Styles[theme].TextPrimary,
    },
    copyLinkButton: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      alignSelf: 'center',
      backgroundColor: Styles[theme].BgTertiary,
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 15,
      marginBottom: 15,
      width: (screenWidth / 100) * 92,
    },
    copyLinkText: {
      fontSize: 18,
      color: Styles[theme].TextPrimary,
    },
    copyIcon: {
      width: 20,
      height: 20,
    },
    shareButton: {
      backgroundColor: Styles[theme].TextButtonAccentInitial,
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 15,
      alignItems: 'center',
      alignSelf: 'center',
      width: (screenWidth / 100) * 92,
    },
    shareButtonText: {
      color: Styles[theme].TextContrast,
      fontSize: 16,
      fontWeight: '600',
    },
  });
