import { useRouter } from 'expo-router';

import { SignInRequest } from '../../../../shared/types/api-types';
import { useAuth } from '../../../../shared/lib/AuthContext/useAuth';
import { useSignInUserMutation } from '../../../../shared/api/graphql/users/endpoints/sign-in/__generated__/SignInUser.mutation';
import { SCREEN_NAMES } from '~/shared/config/screenNames';

export const useLogin = () => {
  const router = useRouter();
  const [signInUserMutation, { error }] = useSignInUserMutation();
  const { setToken, setIsAuthenticated, loading } = useAuth();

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
      router.replace(SCREEN_NAMES.TABS);
    } catch (error: unknown) {
      console.error(error);
    }
  };

  return {
    login,
    loading,
    error,
  };
};
