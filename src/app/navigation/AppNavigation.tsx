import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Tabs } from './TabNavigation';
import { SCREEN_NAMES } from '../../shared/config/screenNames';
import { AppStackParamList } from '../../shared/config/navigationTypes';
import { ProfilePage } from '../../pages/user/profile/ui/ProfilePage';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name="MainTabs"
          component={Tabs}
          options={{ headerShown: false }}
        />

        {<Stack.Screen name={SCREEN_NAMES.PROFILE} component={ProfilePage} />}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
