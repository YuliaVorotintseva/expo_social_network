import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ApolloProvider } from '@apollo/client/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../shared/services/SecureStorageService';
import { AuthProvider } from '../shared/lib/AuthContext/AuthProvider';
import { client } from '../shared/api/apollo/client/ApolloClient';
import { useAuth } from '../shared/lib/AuthContext/useAuth';
import { AuthNavigator } from './navigation/AuthNavigation';
import { AppNavigator } from './navigation/AppNavigation';

function App() {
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
    <View style={styles.container}>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
