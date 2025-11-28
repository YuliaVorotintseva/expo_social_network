import { StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('screen');

const styles = StyleSheet.create({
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
    backgroundColor: '#F4F5F4',
    width: '50%',
    borderRadius: 16,
    paddingVertical: 12,
  },
  btnText: {
    color: '#131313',
    fontSize: 18,
  },
  active: {
    backgroundColor: '#87B71F',
  },
  activeBtnText: {
    color: '#FFFFFF',
  },
});

export default styles;
