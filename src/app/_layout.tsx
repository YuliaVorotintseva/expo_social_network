//import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { ApolloProvider } from '@apollo/client/react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
//import BootSplash from 'react-native-bootsplash';

import { ThemeProvider } from '~/shared/lib/ThemeContext/ThemeProvider';
import { AuthProvider } from '../shared/lib/AuthContext/AuthProvider';
import { client } from '../shared/api/apollo/client/ApolloClient';

export default function RootLayout() {
  /*const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    (async () => {
      await BootSplash.hide({ fade: true });
      setIsAppReady(true);
    })();
  }, []);

  if (!isAppReady) {
    return null;
  }*/

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ApolloProvider client={client}>
        <AuthProvider>
          <ThemeProvider>
            <Stack>
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="logup" options={{ headerShown: false }} />
              <Stack.Screen name="success" options={{ headerShown: false }} />

              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="profile" options={{ headerShown: false }} />
              <Stack.Screen name="post" options={{ headerShown: false }} />

              <Stack.Screen
                name="settings"
                options={{
                  presentation: 'transparentModal',
                  headerShown: false,
                  animation: 'fade',
                }}
              />
              <Stack.Screen
                name="create-post"
                options={{
                  presentation: 'transparentModal',
                  headerShown: false,
                  animation: 'fade',
                }}
              />
              <Stack.Screen
                name="edit-post"
                options={{
                  presentation: 'transparentModal',
                  headerShown: false,
                  animation: 'fade',
                }}
              />
              <Stack.Screen
                name="share"
                options={{
                  presentation: 'transparentModal',
                  headerShown: false,
                  animation: 'fade',
                }}
              />
            </Stack>
          </ThemeProvider>
        </AuthProvider>
      </ApolloProvider>
    </GestureHandlerRootView>
  );
}
