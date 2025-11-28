import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  headerText: {
    fontSize: 32,
    fontWeight: '500',
  },
  profileBtn: {
    width: 40,
    height: 40,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 32,
  },
  tabs: {
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
});

export default styles;
