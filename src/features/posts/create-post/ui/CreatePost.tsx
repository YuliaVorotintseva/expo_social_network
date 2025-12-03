import { FC } from 'react';
import { Controller } from 'react-hook-form';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Image,
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
  TouchableWithoutFeedback,
  ScrollView,
  Keyboard,
} from 'react-native';

import { useCreatePostActions } from '../model/useCreatePostActions';
import { UploadIcon } from '~/shared/icons/UploadIcon';
import BackButton from '~/shared/ui/buttons/BackButton';
import CloseButton from '~/shared/ui/buttons/CloseButton';

import styles from './styles';

type CreatePostProps = {
  isModalOpen: boolean;
  onClose: () => void;
};

export const CreatePost: FC<CreatePostProps> = ({ isModalOpen, onClose }) => {
  const {
    onSubmit,
    pickImage,
    mediaUrl,
    control,
    isDirty,
    isSubmitting,
    error,
  } = useCreatePostActions();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isModalOpen}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView keyboardShouldPersistTaps="handled">
          <SafeAreaView style={styles.wrapper}>
            <View style={styles.header}>
              <BackButton />
              <Text>Create post</Text>
              <CloseButton onClose={onClose} />
            </View>
            <View style={styles.content}>
              <Pressable style={styles.uploadImgArea} onPress={pickImage}>
                {mediaUrl ? (
                  <Image
                    source={{ uri: mediaUrl }}
                    style={styles.previewImage}
                  />
                ) : (
                  <View style={styles.uploadIcon}>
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
                      <Text style={styles.label}>Title</Text>
                      <TextInput
                        placeholder="Enter title of post"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        autoCapitalize="none"
                        style={styles.input}
                      />
                      {!!error && (
                        <Text style={styles.error}>{error.message}</Text>
                      )}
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
                      <Text style={styles.label}>Post</Text>
                      <TextInput
                        placeholder="Enter your post"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        autoCapitalize="none"
                        style={styles.input}
                      />
                      {!!error && (
                        <Text style={styles.error}>{error.message}</Text>
                      )}
                    </View>
                  )}
                />
              </View>
              {!!error && (
                <Text style={styles.error}>{`Problem: ${error}`}</Text>
              )}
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
        </ScrollView>
      </TouchableWithoutFeedback>
    </Modal>
  );
};
