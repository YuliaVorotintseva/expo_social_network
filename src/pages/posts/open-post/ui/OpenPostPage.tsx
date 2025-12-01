import { FC } from 'react';
import { View, Text, Image } from 'react-native';

import { useGetPostByIdQuery } from '../../../../shared/api/graphql/posts/endpoints/get-post-by-id/__generated__/GetPostById.query';

import styles from './styles';
import BackButton from '~/shared/ui/buttons/BackButton';
import LikeButton from '~/shared/ui/buttons/LikeButton';
import ShareButton from '~/shared/ui/buttons/ShareButton';
import { getFormatDate } from '~/shared/utils/getFormatDate';
import { SafeAreaView } from 'react-native-safe-area-context';

type OpenPostPageProps = {
  postId: string;
};

export const OpenPostPage: FC<OpenPostPageProps> = ({ postId }) => {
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
        <Text>{data?.post.title}</Text>
      </View>
      <Text style={styles.createdAt}>
        {getFormatDate(data?.post.createdAt ?? '')}
      </Text>
      <View style={styles.main}>
        <View style={styles.img}>
          {data?.post.mediaUrl ? (
            <Image source={{ uri: data?.post.mediaUrl }} />
          ) : null}
        </View>
        <Text>{data?.post.description}</Text>
        <View style={styles.footer}>
          <View style={styles.userInfo}>
            {data?.post.mediaUrl ? (
              <Image source={{ uri: data.post.author.avatarUrl! }} />
            ) : null}
            <Text>{`${data?.post.author.firstName} ${data?.post.author.lastName?.at(0)}.`}</Text>
          </View>
          <View style={styles.btns}>
            <LikeButton
              postId={data?.post.id ?? ''}
              isLiked={data?.post.isLiked ?? false}
            />
            <Text>{data?.post.likesCount}</Text>
            <ShareButton postId={data?.post.id ?? ''} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
