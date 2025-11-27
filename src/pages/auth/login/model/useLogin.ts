import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../../../../shared/services/SecureStorageService';
import { SignInRequest, UserModel } from '../../../../shared/types/api-types';
import { useSignInUserMutation } from '../../../../shared/api/graphql/users/endpoints/sign-in/__generated__/SignInUser.mutation';
import { useAuth } from '../../../../shared/lib/AuthContext/useAuth';

export const useLogin = () => {
  const [signInUserMutation, { loading, error }] = useSignInUserMutation();
  const { switchIsAuthenticated } = useAuth();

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

      SecureStorageService.set(SecureStorageServiceKeys.TOKEN, token);
      SecureStorageService.set(
        SecureStorageServiceKeys.USER_ID,
        (user as UserModel).id,
      );
      switchIsAuthenticated();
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
