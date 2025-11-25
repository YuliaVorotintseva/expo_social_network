import { Dimensions, StyleSheet } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'visible',
    width: screenWidth,
    height: screenHeight,
  },
  content: {
    flexGrow: 6,
    justifyContent: 'space-between',
    paddingTop: 36,
    paddingBottom: 42,
    paddingHorizontal: 24,
    backgroundColor: '#FFFFFF',
  },
  formInputs: {
    gap: 28,
    marginBottom: 42,
  },
  formText: {
    color: '#2A2A2A',
    fontWeight: 700,
    fontSize: 28,
  },
  label: {
    color: '#2A2A2A',
    fontWeight: 600,
  },
  input: {
    borderBottomColor: '#CFCFCF',
    borderBottomWidth: 1,
    backgroundColor: '#FFFFFF',
    color: '#2A2A2A',
    paddingVertical: 8,
    fontWeight: 400,
    fontSize: 16,
  },
  formBtns: {
    gap: 12,
    alignItems: 'center',
  },
  signUp: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  signUpText: {
    color: '#696969',
  },
  confirmBtn: {
    width: (screenWidth / 100) * 87,
    height: 54,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: {
    color: '#FFFFFF',
  },
  signupBtn: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  signupBtnText: {
    color: '#DE6352',
    fontWeight: 500,
  },
  error: {
    color: '#C2534C',
  },
});

export default styles;
