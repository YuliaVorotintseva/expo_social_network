import { FC } from 'react';
import { View, Text, Image } from 'react-native';

import { useGetPostByIdQuery } from '../../../../shared/api/graphql/posts/endpoints/get-post-by-id/__generated__/GetPostById.query';

import BackButton from '~/shared/ui/buttons/BackButton';
import LikeButton from '~/shared/ui/buttons/LikeButton';
import ShareButton from '~/shared/ui/buttons/ShareButton';
import { getFormatDate } from '~/shared/utils/getFormatDate';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

type OpenPostPageProps = {
  postId: string;
};

export const OpenPostPage: FC<OpenPostPageProps> = ({ postId }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { data, loading } = useGetPostByIdQuery({
    variables: { input: { id: postId } },
  });

  if (loading) {
    return <Text>...Loading</Text>;
  }

  return (
    <SafeAreaView style={styles.content}>
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.text}>{data?.post.title}</Text>
      </View>
      <Text style={styles.createdAt}>
        {getFormatDate(data?.post.createdAt ?? '')}
      </Text>
      <View style={styles.main}>
        <View>
          {!!data?.post.mediaUrl && (
            <Image source={{ uri: data?.post.mediaUrl }} style={styles.img} />
          )}
        </View>
        <Text style={styles.text}>{data?.post.description}</Text>
        <View style={styles.footer}>
          <View style={styles.userInfo}>
            {data?.post.mediaUrl && (
              <Image
                source={{ uri: data.post.author.avatarUrl ?? '' }}
                style={styles.avatar}
              />
            )}
            <Text
              style={styles.userName}
            >{`${data?.post.author.firstName} ${data?.post.author.lastName?.at(0)}.`}</Text>
          </View>
          <View style={styles.btns}>
            <LikeButton
              postId={data?.post.id ?? ''}
              isLiked={data?.post.isLiked ?? false}
            />
            <Text style={styles.text}>{data?.post.likesCount}</Text>
            <ShareButton postId={data?.post.id ?? ''} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
