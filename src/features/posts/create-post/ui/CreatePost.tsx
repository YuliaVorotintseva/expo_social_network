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
import { getStyles } from './styles';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import Styles from '~/shared/styles';

type CreatePostProps = {
  isModalOpen: boolean;
  onClose: () => void;
};

export const CreatePost: FC<CreatePostProps> = ({ isModalOpen, onClose }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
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
                      isDirty && !isSubmitting
                        ? Styles[theme].PrimaryInitial
                        : Styles[theme].PrimaryDisabled,
                  },
                ]}
                disabled={!isDirty || isSubmitting}
              >
                <Text
                  style={{
                    color:
                      isDirty && !isSubmitting
                        ? Styles[theme].TextOnColor
                        : Styles[theme].TextDisabled,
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
