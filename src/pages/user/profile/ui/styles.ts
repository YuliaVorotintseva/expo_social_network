import { Dimensions, StyleSheet } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    backgroundColor: '#FFFFFF',
  },
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    width: screenWidth,
    gap: 40,
  },
  uploadImgArea: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#DEDEDE',
    borderRadius: 80,
    width: (screenWidth / 100) * 43,
    height: 160,
    marginTop: 12,
  },
  previewImage: {
    width: (screenWidth / 100) * 43,
    height: 160,
    borderRadius: 80,
  },
  title: {
    color: '#131313',
    fontWeight: '600',
    fontSize: 18,
  },
  text: {
    fontSize: 18,
    fontWeight: '500',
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
  confirmBtn: {
    position: 'absolute',
    right: 0,
    borderBottomWidth: 2,
  },
  confirmBtnText: {
    fontSize: 16,
    fontWeight: '500',
  },
  error: {
    color: '#C2534C',
  },
});

export default styles;
