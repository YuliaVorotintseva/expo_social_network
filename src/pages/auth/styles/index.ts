import { Dimensions, StyleSheet } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    width: screenWidth,
    gap: 40,
  },
  title: {
    color: '#87B71F',
    fontWeight: '400',
    fontSize: 32,
  },
  text: {
    fontSize: 16,
    color: '#131313',
  },
  formInputs: {
    justifyContent: 'center',
    gap: 16,
    width: '100%',
  },
  label: {
    color: '#9B9B9B',
    fontWeight: '600',
    fontSize: 14,
  },
  input: {
    borderBottomColor: '#9B9B9B',
    borderBottomWidth: 2,
    backgroundColor: '#FFFFFF',
    color: '#131313',
    paddingTop: 12,
    paddingBottom: 16,
    fontWeight: '400',
    fontSize: 16,
    width: '100%',
  },
  formBtns: {
    position: 'absolute',
    bottom: 0,
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: 20,
    width: screenWidth,
  },
  auth: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 4,
  },
  authText: {
    color: '#696969',
  },
  confirmBtn: {
    width: (screenWidth / 100) * 92,
    height: 56,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: {
    color: '#FFFFFF',
  },
  authBtn: {
    backgroundColor: '#FFFFFF',
    borderBottomColor: '#87B71F',
    borderBottomWidth: 1,
  },
  authBtnText: {
    color: '#87B71F',
    fontWeight: '500',
    fontSize: 16,
  },
  error: {
    color: '#C2534C',
  },
});

export default styles;
