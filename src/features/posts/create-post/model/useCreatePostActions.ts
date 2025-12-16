import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

import { useCreatePostMutation } from '~/shared/api/graphql/posts/endpoints/create-post/__generated__/CreatePost.mutation';
import { FindMyPostsDocument } from '~/shared/api/graphql/posts/endpoints/find-my-posts/__generated__/FindMyPosts.query';
import { useForm } from 'react-hook-form';
import { CreatePostRequest } from '~/shared/types/api-types';
import { deleteFile } from '~/shared/api/fetcher/deleteFile';
import { getSignedUrl } from '~/shared/api/fetcher/getSignedUrl';
import { uploadFileToS3 } from '~/shared/api/fetcher/uploadFileToS3';

type MediaFile = {
  file: ImagePicker.ImagePickerAsset;
  signedUrl: string;
  clearUrl: string;
};

type CreatePostFormData = {
  title: string;
  post: string;
};

export const useCreatePostActions = () => {
  const [mediaFile, setMediaFile] = useState<MediaFile | null>(null);
  const [customError, setCustomError] = useState<string | null>(null);
  const [createPostMutation] = useCreatePostMutation();
  const {
    reset,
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
      const signedUrl = await getSignedUrl(result.assets[0], 'POSTS');

      if (!signedUrl) {
        throw new Error('Error occured while getting signed URL');
      }

      const clearUrl = signedUrl.split('?')[0];
      setMediaFile({
        file: result.assets[0],
        signedUrl,
        clearUrl,
      });
    }
  };

  const onSubmit = handleSubmit(async input => {
    try {
      if (!!mediaFile && !!mediaFile.file) {
        await uploadFileToS3(mediaFile.file, mediaFile.signedUrl);

        await createPostMutation({
          variables: {
            input: {
              title: input.title.trim(),
              description: input.post.trim(),
              mediaUrl: mediaFile.clearUrl.trim(),
            } as CreatePostRequest,
          },
          refetchQueries: [
            { query: FindMyPostsDocument, variables: { limit: 10 } },
          ],
        });

        reset();
      }
    } catch (error: any) {
      if (!!mediaFile && !!mediaFile.file) {
        await deleteFile(mediaFile.clearUrl, 'POSTS');
      }

      setCustomError(error.errors[0].extensions.errors[0].errors);
      console.error(JSON.stringify(error, null, 2));
    }
  });

  return {
    onSubmit,
    pickImage,
    mediaUrl: mediaFile?.clearUrl,
    control,
    isDirty,
    isSubmitting,
    error: customError,
  };
};
