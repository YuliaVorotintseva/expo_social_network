import { FC, useState } from 'react';
import { useRouter } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView, View, Text, Image } from 'react-native';

import { useGetAllPostsQuery } from '~/shared/api/graphql/posts/endpoints/get-all-posts/__generated__/GetAllPosts.query';
import { useGetInfoAboutMeQuery } from '~/shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { Tabs } from '~/shared/ui/tabs/Tabs/Tabs';
import PostCard from '~/entities/posts/PostCard';
import Settings from '~/widgets/settings';
import Header from '~/widgets/header';
import Images from '~/shared/images';
import { getStyles } from './styles';

export const MainPage: FC = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [isShowTop, setIsShowTop] = useState(false);
  const { data: user } = useGetInfoAboutMeQuery();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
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
    return (
      <SafeAreaView style={styles.wrapper}>
        <Text>...Loading</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={{ flex: 1, marginTop: 40 }}>
        <Header
          title={`Hello ${user?.userMe.firstName ? user.userMe.firstName : 'unknown'}!`}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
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
                renderItem={({ item }) => (
                  <PostCard
                    post={item}
                    onPress={() => router.push(`/post/${item.id}`)}
                  />
                )}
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
      {isSettingsOpen && (
        <Settings
          isSettingsOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </SafeAreaView>
  );
};
