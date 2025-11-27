import { SignUpRequest, UserModel } from '../../../../shared/types/api-types';
import { useSignUpUserMutation } from '../../../../shared/api/graphql/users/endpoints/sign-up/__generated__/SignUpUser.mutation';
import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../../../../shared/services/SecureStorageService';

export const useLogup = (onNext: () => void) => {
  const [signUpUserMutation, { loading, error }] = useSignUpUserMutation();

  const logup = async (input: SignUpRequest) => {
    try {
      const { data } = await signUpUserMutation({
        variables: { input },
      });

      if (!data || !data.userSignUp) {
        throw new Error('Logup failed: no data received');
      }
      const { user, token } = data.userSignUp;

      if (user != null && token != null) {
        SecureStorageService.set(SecureStorageServiceKeys.TOKEN, token);
        SecureStorageService.set(
          SecureStorageServiceKeys.USER_ID,
          (user as UserModel).id,
        );
        onNext();
      } else {
        throw new Error('Logup failed: no token received');
      }
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return {
    logup,
    loading,
    error,
  };
};
