import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { FavoritesIcon } from '../../shared/icons/FavoritesIcon';
import { MyPostsIcon } from '../../shared/icons/MyPostsIcon';
import { MainIcon } from '../../shared/icons/MainIcon';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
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
