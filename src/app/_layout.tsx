import { Slot } from 'expo-router';
import { ApolloProvider } from '@apollo/client/react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AuthProvider } from '../shared/lib/AuthContext/AuthProvider';
import { client } from '../shared/api/apollo/client/ApolloClient';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ApolloProvider client={client}>
        <AuthProvider>
          <Slot />
        </AuthProvider>
      </ApolloProvider>
    </GestureHandlerRootView>
  );
}
