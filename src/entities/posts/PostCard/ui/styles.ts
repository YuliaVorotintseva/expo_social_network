import { StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('screen');

const styles = StyleSheet.create({
  content: {
    backgroundColor: '#F4F5F4',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
    marginBottom: 4,
    width: screenWidth,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  img: {
    marginTop: 12,
    marginBottom: 20,
    borderRadius: 17,
    width: '92%',
    height: 226,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
