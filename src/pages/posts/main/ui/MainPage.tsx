import { FC, useState } from 'react';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView, View, Text, Image, Pressable } from 'react-native';

import { useGetAllPostsQuery } from '../../../../shared/api/graphql/posts/endpoints/get-all-posts/__generated__/GetAllPosts.query';
import { useGetInfoAboutMeQuery } from '../../../../shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import { Tabs } from '~/shared/ui/tabs/Tabs/Tabs';
import PostCard from '~/entities/posts/PostCard';
import Images from '~/shared/images';
import { UserIcon } from '~/shared/icons/UserIcon';
import styles from './styles';

export const MainPage: FC = () => {
  const [isShowTop, setIsShowTop] = useState(false);
  const { data: user } = useGetInfoAboutMeQuery();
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
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View style={{ flex: 1, marginTop: 40 }}>
        <View style={styles.header}>
          <Text style={styles.headerText}>
            {`Hello ${user?.userMe.firstName ? user.userMe.firstName : 'unknown'}!`}
          </Text>
          <Pressable style={styles.profileBtn}>
            {user?.userMe.avatarUrl ? (
              <Image source={{ uri: user.userMe.avatarUrl }} />
            ) : (
              <UserIcon />
            )}
          </Pressable>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.tabs}>
            <Tabs
              index={isShowTop ? 1 : 0}
              tabs={[{ content: 'New' }, { content: 'Top' }]}
              onChange={index => setIsShowTop(index === 1)}
            />
          </View>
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
        </View>
      </View>
    </SafeAreaView>
  );
};
