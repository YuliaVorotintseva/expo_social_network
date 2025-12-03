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

import { useEditPostActions } from '../model/useEditPostActions';
import { getFormatDate } from '~/shared/utils/getFormatDate';
import { PostModel } from '~/shared/types/api-types';
import BackButton from '~/shared/ui/buttons/BackButton';

import styles from './styles';

type EditPostProps = {
  post: PostModel;
  isModalOpen: boolean;
  onClose: () => void;
};

export const EditPost: FC<EditPostProps> = ({ post, isModalOpen, onClose }) => {
  const {
    onSubmit,
    pickImage,
    mediaUrl,
    control,
    isDirty,
    isSubmitting,
    error,
  } = useEditPostActions(post, onClose);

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
              <Text>{post?.title}</Text>
              <Pressable
                onPress={onSubmit}
                style={[
                  styles.confirmBtn,
                  {
                    borderBottomColor:
                      isDirty && !isSubmitting ? '#87B71F' : '#FFFFFF',
                  },
                ]}
                disabled={!isDirty || isSubmitting}
              >
                <Text
                  style={[
                    styles.confirmBtnText,
                    {
                      color: isDirty && !isSubmitting ? '#87B71F' : '#DEDEDE',
                    },
                  ]}
                >
                  Done
                </Text>
              </Pressable>
            </View>
            <Text style={styles.createdAt}>
              {post?.createdAt ? getFormatDate(post?.createdAt ?? '') : null}
            </Text>
            <View style={styles.content}>
              <Pressable style={styles.uploadImgArea} onPress={pickImage}>
                {!!post && !!post.mediaUrl && (
                  <Image
                    source={{ uri: mediaUrl ?? post.mediaUrl }}
                    style={styles.previewImage}
                  />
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
              <View>
                {!!error && <Text style={styles.error}>{error}</Text>}
              </View>
            </View>
          </SafeAreaView>
        </ScrollView>
      </TouchableWithoutFeedback>
    </Modal>
  );
};
