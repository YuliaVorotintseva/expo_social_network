import { FC } from 'react';
import { useRouter } from 'expo-router';
import { View, Text, Image, TouchableOpacity } from 'react-native';

import { PostModel } from '../../../../shared/types/api-types';

import styles from './styles';
import LikeButton from '~/shared/ui/buttons/LikeButton';
import ShareButton from '~/shared/ui/buttons/ShareButton';
import { getFormatDate } from '~/shared/utils/getFormatDate';

type PostCardProps = {
  post: PostModel;
};

export const PostCard: FC<PostCardProps> = ({ post }) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push(`/post/${post.id}`)}
      style={styles.content}
    >
      <View style={styles.header}>
        <Text>{post.title}</Text>
        <Text>{getFormatDate(post.createdAt)}</Text>
      </View>
      <View style={styles.img}>
        {post.mediaUrl ? <Image source={{ uri: post.mediaUrl }} /> : null}
      </View>
      <View style={styles.footer}>
        <View style={styles.userInfo}>
          {post.author.avatarUrl ? (
            <Image source={{ uri: post.author.avatarUrl }} />
          ) : null}
          <Text>{`${post.author.firstName} ${post.author.lastName?.at(0)}.`}</Text>
        </View>
        <View style={styles.btns}>
          <LikeButton postId={post.id} isLiked={post.isLiked} />
          <Text>{post.likesCount}</Text>
          <ShareButton postId={post.id} />
        </View>
      </View>
    </TouchableOpacity>
  );
};
