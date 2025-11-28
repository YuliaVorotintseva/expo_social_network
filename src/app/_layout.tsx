import { Stack, useRouter } from 'expo-router';
import { Text } from 'react-native';
import { useEffect } from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../shared/services/SecureStorageService';
import { AuthProvider } from '../shared/lib/AuthContext/AuthProvider';
import { client } from '../shared/api/apollo/client/ApolloClient';
import { useAuth } from '../shared/lib/AuthContext/useAuth';

function AppLayout() {
  const { isAuthenticated, switchIsAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const token = await SecureStorageService.get(
        SecureStorageServiceKeys.TOKEN,
      );
      if (token && !isAuthenticated) {
        switchIsAuthenticated();
      }
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('(tabs)');
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <Text>Loading...</Text>;
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="logup" options={{ headerShown: false }} />
      <Stack.Screen name="success" options={{ headerShown: false }} />

      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="profile" options={{ headerShown: false }} />
      <Stack.Screen name="post" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ApolloProvider client={client}>
        <AuthProvider>
          <AppLayout />
        </AuthProvider>
      </ApolloProvider>
    </SafeAreaProvider>
  );
}
