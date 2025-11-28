import { FC, useState } from 'react';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView, View, Text, Image } from 'react-native';

import { useGetAllPostsQuery } from '../../../../shared/api/graphql/posts/endpoints/get-all-posts/__generated__/GetAllPosts.query';
import PostCard from '~/entities/posts/PostCard';
import Images from '~/shared/images';

export const MainPage: FC = () => {
  const [isShowTop] = useState(false);
  const { data, loading, fetchMore } = useGetAllPostsQuery({
    variables: {
      limit: 10,
      type: isShowTop ? 'TOP' : 'NEW',
    },
  });

  const onEndReached = () => {
    const { posts } = data || {};
    if (loading || !posts?.pageInfo?.afterCursor) {
      return;
    }

    fetchMore({
      variables: {
        afterCursor: posts.pageInfo.afterCursor,
        limit: 10,
        type: isShowTop ? 'TOP' : 'NEW',
      },
    });
  };

  if (loading) {
    return <Text>...Loading</Text>;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {data?.posts?.data?.length ? (
        <View style={{ flex: 1 }}>
          <FlashList
            key={isShowTop ? 'TOP' : 'NEW'}
            data={data.posts.data}
            estimatedItemSize={364}
            renderItem={({ item }) => <PostCard post={item} />}
            keyExtractor={item => item.id}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
          />
        </View>
      ) : (
        <View>
          <Image source={Images.noPosts} />
          <Text>You haven't posted any posts yet</Text>
        </View>
      )}
    </SafeAreaView>
  );
};
