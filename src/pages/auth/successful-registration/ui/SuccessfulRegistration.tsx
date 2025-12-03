import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Images from '../../../../shared/images';
import { CheckIcon } from '../../../../shared/icons/CheckIcon';
import { useAuth } from '../../../../shared/lib/AuthContext/useAuth';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

export const SuccessfulRegistrationPage = () => {
  const { setIsAuthenticated } = useAuth();
  const { theme } = useTheme();
  const styles = getStyles(theme);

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
