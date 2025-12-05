import { FC } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

import LikeButton from '~/shared/ui/buttons/LikeButton';
import ShareButton from '~/shared/ui/buttons/ShareButton';
import { getFormatDate } from '~/shared/utils/getFormatDate';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { PostModel } from '../../../../shared/types/api-types';
import { getStyles } from './styles';

type PostCardProps = {
  post: PostModel;
  onPress: () => void;
};

export const PostCard: FC<PostCardProps> = ({ post, onPress }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <TouchableOpacity onPress={onPress} style={styles.content}>
      <View style={styles.header}>
        <Text style={styles.text}>{post.title}</Text>
        <Text style={styles.text}>{getFormatDate(post.createdAt)}</Text>
      </View>
      <View>
        {post.mediaUrl && (
          <Image source={{ uri: post.mediaUrl }} style={styles.img} />
        )}
      </View>
      <View style={styles.footer}>
        <View style={styles.userInfo}>
          {post.author.avatarUrl && (
            <Image
              source={{ uri: post.author.avatarUrl }}
              style={styles.avatar}
            />
          )}
          <Text style={styles.text}>
            {`${post.author.firstName} ${post.author.lastName?.at(0)}.`}
          </Text>
        </View>
        <View style={styles.btns}>
          <LikeButton postId={post.id} isLiked={post.isLiked} />
          <Text style={styles.text}>{post.likesCount}</Text>
          <ShareButton postId={post.id} />
        </View>
      </View>
    </TouchableOpacity>
  );
};
