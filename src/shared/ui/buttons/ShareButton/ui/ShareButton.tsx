import { FC } from 'react';
import { Share, Pressable } from 'react-native';

import { useGetPostByIdQuery } from '~/shared/api/graphql/posts/endpoints/get-post-by-id/__generated__/GetPostById.query';
import { ShareIcon } from '~/shared/icons/ShareIcon';
import { ENV } from '~/shared/config/env';

export const ShareButton: FC<{ id: string }> = ({ id }) => {
  const { data } = useGetPostByIdQuery({
    variables: {
      input: { id },
    },
  });
  const postUrl = `${ENV.REQUEST_URL}/post/${id}`;

  const onSharePost = async () => {
    try {
      const result = await Share.share({
        message: `${data?.post.title}\n${postUrl}`,
        url: postUrl,
        title: data?.post.title,
      });

      if (result.action === Share.sharedAction) {
        console.log('Success');
      }
    } catch (error: any) {
      console.error(error.message);
    }
  };

  return (
    <Pressable onPress={onSharePost}>
      <ShareIcon />
    </Pressable>
  );
};
