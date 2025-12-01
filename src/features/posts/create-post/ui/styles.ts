import { StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('screen');

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  content: {
    paddingTop: 28,
  },
  uploadImgArea: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F5F4',
    borderColor: '#87B71F',
    borderStyle: 'dashed',
    borderRadius: 24,
    borderWidth: 2,
    width: (screenWidth / 100) * 92,
    height: 166,
    marginBottom: 24,
  },
  previewImage: {
    width: (screenWidth / 100) * 92,
    height: 166,
    borderRadius: 24,
  },
  uploadIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    color: '#9B9B9B',
    fontWeight: '600',
    fontSize: 14,
  },
  inputs: {
    justifyContent: 'space-between',
    gap: 20,
    marginBottom: 52,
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
  publishBtn: {
    width: (screenWidth / 100) * 92,
    height: 56,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    color: '#C2534C',
  },
});

export default styles;
