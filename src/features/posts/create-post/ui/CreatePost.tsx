import { FC, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image, Modal, Pressable, Text, TextInput, View } from 'react-native';

import { useCreatePostMutation } from '~/shared/api/graphql/posts/endpoints/create-post/__generated__/CreatePost.mutation';
import { Controller, useForm } from 'react-hook-form';
import { UploadIcon } from '~/shared/icons/UploadIcon';
import { CreatePostRequest } from '~/shared/types/api-types';
import { useFileUpload } from '~/shared/api/fetcher/useFileUpload';
import BackButton from '~/shared/ui/buttons/BackButton';
import CloseButton from '~/shared/ui/buttons/CloseButton';

import styles from './styles';

type CreatePostProps = {
  isModalOpen: boolean;
  onClose: () => void;
};

type CreatePostFormData = {
  title: string;
  post: string;
};

export const CreatePost: FC<CreatePostProps> = ({ isModalOpen, onClose }) => {
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const { uploadFile } = useFileUpload();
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
      const clearUrl = await uploadFile(result.assets[0], 'POSTS');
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

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isModalOpen}
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.wrapper}>
        <View style={styles.header}>
          <BackButton />
          <Text>Create post</Text>
          <CloseButton onClose={onClose} />
        </View>
        <View style={styles.content}>
          <Pressable style={styles.uploadImgArea} onPress={pickImage}>
            {mediaUrl ? (
              <Image source={{ uri: mediaUrl }} style={styles.previewImage} />
            ) : (
              <View>
                <UploadIcon />
                <Text>Upload your photo here</Text>
              </View>
            )}
          </Pressable>
          <View style={styles.inputs}>
            <Controller
              name="title"
              control={control}
              rules={{ required: 'Title is required' }}
              render={({
                field: { onBlur, onChange, value },
                fieldState: { error },
              }) => (
                <View>
                  <Text style={styles.label}>E-mail</Text>
                  <TextInput
                    placeholder="Enter title of post"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    autoCapitalize="none"
                    style={styles.input}
                  />
                  {!!error && <Text style={styles.error}>{error.message}</Text>}
                </View>
              )}
            />
            <Controller
              name="post"
              control={control}
              rules={{ required: 'Content is required' }}
              render={({
                field: { onBlur, onChange, value },
                fieldState: { error },
              }) => (
                <View>
                  <Text style={styles.label}>E-mail</Text>
                  <TextInput
                    placeholder="Enter your post"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    autoCapitalize="none"
                    style={styles.input}
                  />
                  {!!error && <Text style={styles.error}>{error.message}</Text>}
                </View>
              )}
            />
          </View>
          {!!error && <Text style={styles.error}>{error.message}</Text>}
          <Pressable
            onPress={onSubmit}
            style={[
              styles.publishBtn,
              {
                backgroundColor:
                  isDirty && !isSubmitting ? '#87B71F' : '#DEDEDE',
              },
            ]}
            disabled={!isDirty || isSubmitting}
          >
            <Text
              style={{
                color: isDirty && !isSubmitting ? '#FFFFFF' : '#9B9B9B',
              }}
            >
              Publish
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
