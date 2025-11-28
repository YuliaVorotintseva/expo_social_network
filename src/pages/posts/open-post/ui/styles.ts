import { StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('screen');

const styles = StyleSheet.create({
  content: {
    flex: 1,
    width: screenWidth,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
  },
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  main: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  createdAt: {
    alignSelf: 'center',
    color: '#9B9B9B',
    fontSize: 14,
    marginBottom: 8,
  },
  img: {
    marginTop: 8,
    marginBottom: 20,
    borderRadius: 17,
    width: '92%',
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
  btns: {
    flexDirection: 'row',
    gap: 12,
  },
});

export default styles;
