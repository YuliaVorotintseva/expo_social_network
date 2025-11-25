import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { SCREEN_NAMES } from '../../shared/config/screenNames';
import { FavoritesIcon } from '../../shared/icons/FavoritesIcon';
import { MyPostsIcon } from '../../shared/icons/MyPostsIcon';
import { MainIcon } from '../../shared/icons/MainIcon';
import { TabParamList } from '../../shared/config/navigationTypes';
import FavoritePostsPage from '../../pages/posts/favorites';
import MyPostsPage from '../../pages/posts/my-posts';
import MainPage from '../../pages/posts/main';

const Tab = createBottomTabNavigator<TabParamList>();

export function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }: any) => ({
        tabBarIcon: ({ focused }: any) => {
          const iconProps = { isActive: focused };
          if (route.name === SCREEN_NAMES.MAIN) {
            return <MainIcon {...iconProps} />;
          } else if (route.name === SCREEN_NAMES.FAVORITES) {
            return <FavoritesIcon {...iconProps} />;
          } else if (route.name === SCREEN_NAMES.MY_POSTS) {
            return <MyPostsIcon {...iconProps} />;
          }
          return null;
        },
        tabBarLabel: ({ focused }: any) => {
          const label =
            route.name === SCREEN_NAMES.MAIN
              ? 'Main'
              : route.name === SCREEN_NAMES.FAVORITES
                ? 'Favorites'
                : 'My posts';

          return (
            <Text
              style={{
                color: focused ? '#87B71F' : '#DEDEDE',
                fontSize: 12,
              }}
            >
              {label}
            </Text>
          );
        },
        tabBarStyle: {
          backgroundColor: '#ffffff',
          height: 70,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          elevation: 5,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 4,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name={SCREEN_NAMES.MAIN} component={MainPage} />
      <Tab.Screen name={SCREEN_NAMES.FAVORITES} component={FavoritePostsPage} />
      <Tab.Screen name={SCREEN_NAMES.MY_POSTS} component={MyPostsPage} />
    </Tab.Navigator>
  );
}
