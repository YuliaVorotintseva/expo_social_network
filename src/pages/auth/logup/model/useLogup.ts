import {
  SignUpRequest,
  UserModel,
  useSignUpUserMutation,
} from '../../../../shared/types/api-types';
import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../../../../shared/services/SecureStorageService';

export const useLogup = (onNext: () => void) => {
  const [logUpUserMutation, { loading, error }] = useSignUpUserMutation();

  const logup = async (input: SignUpRequest) => {
    try {
      const { data } = await logUpUserMutation({
        variables: { input },
      });

      if (!data || !data.userSignUp) {
        throw new Error('Logup failed: no data received');
      }
      const { user, token } = data.userSignUp;

      if (user && token != null) {
        SecureStorageService.set(SecureStorageServiceKeys.TOKEN, token);
        SecureStorageService.set(
          SecureStorageServiceKeys.USER_ID,
          (user as UserModel).id,
        );
        onNext();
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
