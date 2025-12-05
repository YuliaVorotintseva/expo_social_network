import { FC } from 'react';
import { Controller } from 'react-hook-form';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Image,
  Pressable,
  Text,
  TextInput,
  View,
  TouchableWithoutFeedback,
  ScrollView,
  Keyboard,
} from 'react-native';

import { useGetPostByIdQuery } from '~/shared/api/graphql/posts/endpoints/get-post-by-id/__generated__/GetPostById.query';
import { useEditPostActions } from '../model/useEditPostActions';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getFormatDate } from '~/shared/utils/getFormatDate';
import BackButton from '~/shared/ui/buttons/BackButton';
import { getStyles } from './styles';
import Styles from '~/shared/styles';

type EditPostProps = {
  postId: string;
};

export const EditPost: FC<EditPostProps> = ({ postId }) => {
  const { data, loading } = useGetPostByIdQuery({
    variables: {
      input: { id: postId },
    },
  });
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
  } = useEditPostActions(
    data?.post.id ?? '',
    data?.post.title ?? '',
    data?.post.description ?? '',
  );

  if (loading) {
    return <Text>...Loading</Text>;
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <SafeAreaView style={styles.wrapper}>
          <View style={styles.header}>
            <BackButton />
            <Text>{data?.post?.title}</Text>
            <Pressable
              onPress={onSubmit}
              style={[
                styles.confirmBtn,
                {
                  borderBottomColor:
                    isDirty && !isSubmitting
                      ? Styles[theme].BorderDefault
                      : Styles[theme].BgPrimary,
                },
              ]}
              disabled={!isDirty || isSubmitting}
            >
              <Text
                style={[
                  styles.confirmBtnText,
                  {
                    color:
                      isDirty && !isSubmitting
                        ? Styles[theme].TextPositive
                        : Styles[theme].TextTertiary,
                  },
                ]}
              >
                Done
              </Text>
            </Pressable>
          </View>
          <Text style={styles.createdAt}>
            {data?.post?.createdAt
              ? getFormatDate(data?.post?.createdAt ?? '')
              : null}
          </Text>
          <View style={styles.content}>
            <Pressable style={styles.uploadImgArea} onPress={pickImage}>
              {!!data?.post && !!data?.post.mediaUrl && (
                <Image
                  source={{ uri: mediaUrl ?? data?.post.mediaUrl }}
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
                      placeholderTextColor={Styles[theme].TextSecondary}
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
                      placeholderTextColor={Styles[theme].TextSecondary}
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
            <View>{!!error && <Text style={styles.error}>{error}</Text>}</View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};
