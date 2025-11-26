import { Stack } from 'expo-router';
import { Text } from 'react-native';
import { useEffect, useState } from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../shared/services/SecureStorageService';
import { AuthProvider } from '../shared/lib/AuthContext/AuthProvider';
import { client } from '../shared/api/apollo/client/ApolloClient';
import { useAuth } from '../shared/lib/AuthContext/useAuth';

function AppContent() {
  const { isAuthenticated, switchIsAuthenticated } = useAuth();
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await SecureStorageService.get(
        SecureStorageServiceKeys.TOKEN,
      );
      if (token) {
        switchIsAuthenticated();
      }
      setIsAuthChecked(true);
    };
    checkAuth();
  }, []);

  if (!isAuthChecked) {
    return <Text>Loading...</Text>;
  }

  return (
    <Stack>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="profile"
            options={{ title: 'Profile', headerShown: false }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="index"
            options={{ title: 'Log In', headerShown: false }}
          />
          <Stack.Screen
            name="logup"
            options={{ title: 'Sign Up', headerShown: false }}
          />
          <Stack.Screen
            name="success"
            options={{ title: 'Success', headerShown: false }}
          />
        </>
      )}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ApolloProvider client={client}>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ApolloProvider>
    </SafeAreaProvider>
  );
}
