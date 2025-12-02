import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Images from '../../../../shared/images';
import { CheckIcon } from '../../../../shared/icons/CheckIcon';
import { useAuth } from '../../../../shared/lib/AuthContext/useAuth';

import styles from './styles';

export const SuccessfulRegistrationPage = () => {
  const { setIsAuthenticated } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image source={Images.label} />
        <Text>
          <CheckIcon />
          You have been registered!
        </Text>
      </View>
      <Pressable
        onPress={() => setIsAuthenticated(true)}
        style={styles.startBtn}
      >
        <Text style={styles.startBtnText}>Continue</Text>
      </Pressable>
    </SafeAreaView>
  );
};
