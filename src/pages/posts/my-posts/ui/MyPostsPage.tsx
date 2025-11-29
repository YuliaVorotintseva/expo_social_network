import { FC, useState } from 'react';
import { FlashList } from '@shopify/flash-list';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useFindMyPostsQuery } from '~/shared/api/graphql/posts/endpoints/find-my-posts/__generated__/FindMyPosts.query';
import { useSettings } from '~/shared/lib/SettingsContext/useSettings';
import { CreatePost } from '~/features/posts/create-post/ui/CreatePost';
import CreateButton from '~/shared/ui/buttons/CreateButton';
import PostCard from '~/entities/posts/PostCard';
import Settings from '~/widgets/settings';
import Header from '~/widgets/header';
import Images from '~/shared/images';

import styles from './styles';

export const MyPostsPage: FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isSettingsOpen } = useSettings();
  const { data, loading, fetchMore } = useFindMyPostsQuery({
    variables: {
      limit: 10,
    },
  });

  const onEndReached = () => {
    const { myPosts } = data || {};
    if (loading || !myPosts?.pageInfo?.afterCursor) {
      return;
    }

    fetchMore({
      variables: {
        afterCursor: myPosts.pageInfo.afterCursor,
        limit: 10,
      },
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.wrapper}>
        <Text>...Loading</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.wrapper}>
      <Header title="My posts" />
      <View style={{ flex: 1 }}>
        {data?.myPosts?.data?.length ? (
          <View style={{ flex: 1 }}>
            <FlashList
              data={data.myPosts.data}
              estimatedItemSize={364}
              renderItem={({ item }) => <PostCard post={item} />}
              keyExtractor={item => item.id}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.5}
            />
          </View>
        ) : (
          <View style={styles.noPosts}>
            <Image source={Images.noPosts} />
            <Text>You haven't posted any posts yet</Text>
          </View>
        )}
        <CreateButton onOpen={() => setIsModalOpen(true)} />
        <CreatePost
          isModalOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </View>
      {isSettingsOpen && <Settings />}
    </SafeAreaView>
  );
};
