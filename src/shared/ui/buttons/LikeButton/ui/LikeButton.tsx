import { FC } from 'react';
import { Pressable } from 'react-native';

import { LikeIcon } from '~/shared/icons/LikeIcon';
import { useLikePostMutation } from '../../../../api/graphql/posts/endpoints/like-post/__generated__/LikePost.mutation';
import { useUnlikePostMutation } from '../../../../api/graphql/posts/endpoints/unlike-post/__generated__/UnlikePost.mutation';

export const LikeButton: FC<{ postId: string; isLiked: boolean }> = ({
  postId,
  isLiked,
}) => {
  const [likePostMutation] = useLikePostMutation();
  const [unlikePostMutation] = useUnlikePostMutation();

  const handlePress = () => {
    if (isLiked) {
      unlikePostMutation({
        variables: { input: { id: postId } },
      });
    } else {
      likePostMutation({
        variables: { input: { id: postId } },
      });
    }
  };

  return (
    <Pressable onPress={handlePress}>
      <LikeIcon isLiked={isLiked} />
    </Pressable>
  );
};
