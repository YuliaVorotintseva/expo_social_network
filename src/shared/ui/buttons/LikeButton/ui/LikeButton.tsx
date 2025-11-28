import { FC, useState } from 'react';
import { Pressable } from 'react-native';

import { LikeIcon } from '~/shared/icons/LikeIcon';
import { useLikePostMutation } from '../../../../api/graphql/posts/endpoints/like-post/__generated__/LikePost.mutation';
import { useUnlikePostMutation } from '../../../../api/graphql/posts/endpoints/unlike-post/__generated__/UnlikePost.mutation';

export const LikeButton: FC<{ postId: string }> = ({ postId }) => {
  const [isActive, setIsActive] = useState(false);
  const [likePostMutation] = useLikePostMutation();
  const [unlikePostMutation] = useUnlikePostMutation();

  const handlePress = () => {
    if (isActive) {
      unlikePostMutation({
        variables: { input: { id: postId } },
      });
    } else {
      likePostMutation({
        variables: { input: { id: postId } },
      });
    }
    setIsActive(prev => !prev);
  };

  return (
    <Pressable onPress={handlePress}>
      <LikeIcon isActive={isActive} />
    </Pressable>
  );
};
