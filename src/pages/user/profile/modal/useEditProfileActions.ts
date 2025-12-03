import * as ImagePicker from 'expo-image-picker';

import { useGetInfoAboutMeQuery } from '~/shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import { useUpdateUserMutation } from '~/shared/api/graphql/users/endpoints/update-user/__generated__/UpdateUser.mutation';
import { EditProfileRequest, GenderType } from '~/shared/types/api-types';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { deleteFile } from '~/shared/api/fetcher/deleteFile';
import { getSignedUrl } from '~/shared/api/fetcher/getSignedUrl';
import { uploadFileToS3 } from '~/shared/api/fetcher/uploadFileToS3';

type AvatarFile = {
  file: ImagePicker.ImagePickerAsset;
  signedUrl: string;
  clearUrl: string;
};

type ProfilePageFormData = {
  birthDate?: string;
  country?: string;
  email: string;
  firstName?: string;
  gender?: GenderType;
  lastName?: string;
  middleName?: string;
  phone?: string;
};

export const useEditProfileActions = () => {
  const [customError, setCustomError] = useState<string | null>(null);
  const { data } = useGetInfoAboutMeQuery();
  const [updateUserMutation] = useUpdateUserMutation();
  const [avatarFile, setAvatarFile] = useState<AvatarFile | null>(null);
  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm<ProfilePageFormData>({
    defaultValues: {
      birthDate: data?.userMe.birthDate ?? '',
      country: data?.userMe.country ?? '',
      email: data?.userMe.email,
      firstName: data?.userMe.firstName ?? '',
      gender: (data?.userMe.gender as GenderType) ?? 'MALE',
      lastName: data?.userMe.lastName ?? '',
      middleName: data?.userMe.middleName ?? '',
      phone: data?.userMe.phone ?? '',
    },
    mode: 'onBlur',
  });

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      const signedUrl = await getSignedUrl(result.assets[0], 'AVATARS');

      if (!signedUrl) {
        throw new Error('Error occured while getting signed URL');
      }

      const clearUrl = signedUrl.split('?')[0];
      setAvatarFile({
        file: result.assets[0],
        signedUrl,
        clearUrl,
      });
    }
  };

  const onSubmit = handleSubmit(async input => {
    try {
      if (!!avatarFile && !!avatarFile.file) {
        await uploadFileToS3(avatarFile.file, avatarFile.signedUrl);
      }

      const userData: EditProfileRequest = {
        avatarUrl: avatarFile?.clearUrl,
        firstName: input.firstName,
        lastName: input.lastName,
        middleName: input.middleName,
        gender: input.gender,
        birthDate: input.birthDate,
        email: input.email,
        phone: input.phone,
        country: input.country,
      };

      const response = await updateUserMutation({
        variables: {
          input: userData,
        },
      });

      if (response.data?.userEditProfile.user) {
        reset();
      }
    } catch (error: any) {
      if (!!avatarFile && !!avatarFile.file) {
        await deleteFile(avatarFile.clearUrl, 'AVATARS');
      }

      setCustomError(error.errors[0].extensions.errors[0].errors);
      console.error(JSON.stringify(error, null, 2));
    }
  });

  return {
    control,
    isDirty,
    isSubmitting,
    pickImage,
    onSubmit,
    avatarUrl: avatarFile?.clearUrl,
    error: customError,
  };
};
