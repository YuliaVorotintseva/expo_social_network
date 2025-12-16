import { Redirect, Stack } from 'expo-router';

import { useAuth } from '~/shared/lib/AuthContext/useAuth';

export default function PostLayout() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    return <Redirect href="../" />;
  }

  return (
    <Stack>
      <Stack.Screen name="[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
