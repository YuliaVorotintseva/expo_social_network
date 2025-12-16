import { Tabs, Redirect } from 'expo-router';
import { Text } from 'react-native';

import { FavoritesIcon } from '../../shared/icons/FavoritesIcon';
import { MyPostsIcon } from '../../shared/icons/MyPostsIcon';
import { MainIcon } from '../../shared/icons/MainIcon';
import { useAuth } from '~/shared/lib/AuthContext/useAuth';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import Styles from '~/shared/styles';

export default function TabsLayout() {
  const { isAuthenticated, loading } = useAuth();
  const { theme } = useTheme();

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    return <Redirect href="../" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: Styles[theme].BgPrimary,
          height: 70,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Main',
          tabBarIcon: ({ focused }: any) => {
            const iconProps = { isActive: focused };
            return <MainIcon {...iconProps} />;
          },
          tabBarLabel: ({ focused }: any) => (
            <Text
              style={{
                color: focused
                  ? Styles[theme].TextAccent
                  : Styles[theme].TextTertiary,
                fontSize: 12,
              }}
            >
              Main
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ focused }: any) => {
            const iconProps = { isActive: focused };
            return <FavoritesIcon {...iconProps} />;
          },
          tabBarLabel: ({ focused }: any) => (
            <Text
              style={{
                color: focused
                  ? Styles[theme].TextAccent
                  : Styles[theme].TextTertiary,
                fontSize: 12,
              }}
            >
              Favorites
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="my-posts"
        options={{
          title: 'My posts',
          tabBarIcon: ({ focused }: any) => {
            const iconProps = { isActive: focused };
            return <MyPostsIcon {...iconProps} />;
          },
          tabBarLabel: ({ focused }: any) => (
            <Text
              style={{
                color: focused
                  ? Styles[theme].TextAccent
                  : Styles[theme].TextTertiary,
                fontSize: 12,
              }}
            >
              My posts
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}
