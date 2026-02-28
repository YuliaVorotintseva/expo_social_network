import { Redirect } from 'expo-router';

import LogInPage from '~/pages/auth/login';
import { useAuth } from '~/shared/lib/AuthContext/useAuth';

export default function LogIn() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    return <LogInPage />;
  }

  return <Redirect href="(tabs)" />;
}
