import { useState } from 'react';
import { useRouter } from 'expo-router';

import { SignInRequest } from '../../../../shared/types/api-types';
import { useAuth } from '../../../../shared/lib/AuthContext/useAuth';
import { useSignInUserMutation } from '../../../../shared/api/graphql/users/endpoints/sign-in/__generated__/SignInUser.mutation';

export const useLogin = () => {
  const router = useRouter();
  const [customError, setCustomError] = useState<string | null>(null);
  const { setToken, setIsAuthenticated, loading } = useAuth();
  const [signInUserMutation] = useSignInUserMutation();

  const login = async (input: SignInRequest) => {
    try {
      const { data } = await signInUserMutation({
        variables: { input },
      });

      if (!data || !data.userSignIn) {
        throw new Error('Login failed: no user data received');
      }
      const { user, token } = data.userSignIn;

      if (user == null || token == null) {
        throw new Error('Login failed: no token received');
      }

      await setToken(token);
      setIsAuthenticated(true);
      router.replace('(tabs)');
    } catch (error: any) {
      setCustomError(error.errors[0].extensions.errors[0].errors);
      console.error(JSON.stringify(error, null, 2));
    }
  };

  return {
    login,
    loading,
    error: customError,
  };
};
