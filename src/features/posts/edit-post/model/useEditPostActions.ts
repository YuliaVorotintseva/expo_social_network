import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as ImagePicker from 'expo-image-picker';

import { useUpdatePostMutation } from '~/shared/api/graphql/posts/endpoints/update-post/__generated__/UpdatePost.mutation';
import { EditPostRequest, PostModel } from '~/shared/types/api-types';
import { getClearUrl } from '~/shared/api/fetcher/getClearUrl';

type EditPostFormData = {
  title: string;
  post: string;
};

export const useEditPostActions = (post: PostModel) => {
  const [mediaUrl, setMediaUrl] = useState<string>(post.mediaUrl);
  const [updatePostMutation, { error }] = useUpdatePostMutation();
  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm<EditPostFormData>({
    defaultValues: {
      title: post.title,
      post: post.description,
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
      const postData: EditPostRequest = {
        mediaUrl,
        id: post.id,
        title: input.title,
        description: input.post,
      };
      await updatePostMutation({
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
