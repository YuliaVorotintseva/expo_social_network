import { Tabs, Redirect } from 'expo-router';
import { ActivityIndicator, Text, View } from 'react-native';

import { FavoritesIcon } from '../../shared/icons/FavoritesIcon';
import { MyPostsIcon } from '../../shared/icons/MyPostsIcon';
import { MainIcon } from '../../shared/icons/MainIcon';
import { useAuth } from '~/shared/lib/AuthContext/useAuth';

const LoadingScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <ActivityIndicator size="large" />
  </View>
);

export default function TabsLayout() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#ffffff',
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
                color: focused ? '#87B71F' : '#DEDEDE',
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
                color: focused ? '#87B71F' : '#DEDEDE',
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
                color: focused ? '#87B71F' : '#DEDEDE',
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
