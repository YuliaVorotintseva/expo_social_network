import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

import { useCreatePostMutation } from '~/shared/api/graphql/posts/endpoints/create-post/__generated__/CreatePost.mutation';
import { useForm } from 'react-hook-form';
import { CreatePostRequest } from '~/shared/types/api-types';
import { getClearUrl } from '~/shared/api/fetcher/getClearUrl';

type CreatePostFormData = {
  title: string;
  post: string;
};

export const useCreatePostActions = () => {
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const [createPostMutation, { error }] = useCreatePostMutation();
  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm<CreatePostFormData>({
    defaultValues: {
      title: '',
      post: '',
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
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      const clearUrl = await getClearUrl('POSTS', result.assets[0]);
      setMediaUrl(clearUrl);
    }
  };

  const onSubmit = handleSubmit(async input => {
    try {
      const postData: CreatePostRequest = {
        title: input.title,
        description: input.post,
        mediaUrl,
      };
      await createPostMutation({
        variables: {
          input: postData,
        },
      });
    } catch (error: unknown) {
      console.error(error);
    }
  });

  return {
    onSubmit,
    pickImage,
    mediaUrl,
    control,
    isDirty,
    isSubmitting,
    error,
  };
};
