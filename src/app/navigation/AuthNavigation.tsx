import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthStackParamList } from '../../shared/config/navigationTypes';
import { SCREEN_NAMES } from '../../shared/config/screenNames';
import LogInInPage from '../../pages/auth/login';
import LogUpPage from '../../pages/auth/logup';
import SuccessfulRegistrationPage from '../../pages/auth/successful-registration';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={SCREEN_NAMES.LOG_IN}>
        <Stack.Screen
          name={SCREEN_NAMES.LOG_IN}
          component={LogInInPage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={SCREEN_NAMES.LOG_UP}
          component={LogUpPage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={SCREEN_NAMES.SUCCESS}
          component={SuccessfulRegistrationPage}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
