import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as ImagePicker from 'expo-image-picker';

import { useUpdatePostMutation } from '~/shared/api/graphql/posts/endpoints/update-post/__generated__/UpdatePost.mutation';
import { EditPostRequest, PostModel } from '~/shared/types/api-types';
import { deleteFile } from '~/shared/api/fetcher/deleteFile';
import { getSignedUrl } from '~/shared/api/fetcher/getSignedUrl';
import { uploadFileToS3 } from '~/shared/api/fetcher/uploadFileToS3';

type MediaFile = {
  file: ImagePicker.ImagePickerAsset | null;
  signedUrl: string;
  clearUrl: string;
};

type EditPostFormData = {
  title: string;
  post: string;
};

export const useEditPostActions = (
  currentPost: PostModel,
  onClose: () => void,
) => {
  const [customError, setCustomError] = useState<string | null>(null);
  const [mediaFile, setMediaFile] = useState<MediaFile>();
  const [updatePostMutation] = useUpdatePostMutation();
  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm<EditPostFormData>({
    defaultValues: {
      title: currentPost?.title ?? '',
      post: currentPost?.description ?? '',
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
      }

      const postData: EditPostRequest = {
        mediaUrl: mediaFile?.clearUrl,
        id: currentPost?.id,
        title: input.title,
        description: input.post,
      };

      await updatePostMutation({
        variables: {
          input: postData,
        },
      });

      onClose();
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
