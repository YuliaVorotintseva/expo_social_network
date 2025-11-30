import * as ImagePicker from 'expo-image-picker';

import { useGetInfoAboutMeQuery } from '~/shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import { useUpdateUserMutation } from '~/shared/api/graphql/users/endpoints/update-user/__generated__/UpdateUser.mutation';
import { EditProfileRequest, GenderType } from '~/shared/types/api-types';
import { useFileUpload } from '~/shared/api/fetcher/useFileUpload';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

export type ProfilePageFormData = {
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
  const { uploadFile } = useFileUpload();
  const { data } = useGetInfoAboutMeQuery();
  const [updateUserMutation] = useUpdateUserMutation();
  const [avatarUrl, setAvatarUrl] = useState<string>(
    data?.userMe.avatarUrl ?? '',
  );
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
      const clearUrl = await uploadFile(result.assets[0], 'AVATARS');
      setAvatarUrl(clearUrl);
    }
  };

  const onSubmit = handleSubmit(async input => {
    try {
      const userData: EditProfileRequest = {
        avatarUrl,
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
      if (response.data?.userEditProfile.user) reset();
    } catch (error: unknown) {
      console.error(error);
    }
  });

  return {
    control,
    isDirty,
    isSubmitting,
    pickImage,
    onSubmit,
    avatarUrl,
  };
};
