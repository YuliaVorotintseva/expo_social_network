import { FC, useState } from 'react';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, Image } from 'react-native';
import { FlashList } from '@shopify/flash-list';

import { useFindFavoritesPostsQuery } from '~/shared/api/graphql/posts/endpoints/find-favorite-posts/__generated__/FindFavoritePosts.query';
import PostCard from '~/entities/posts/PostCard';
import Settings from '~/widgets/settings';
import Header from '~/widgets/header';
import Images from '~/shared/images';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

export const FavoritePostsPage: FC = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { data, loading, fetchMore } = useFindFavoritesPostsQuery({
    variables: {
      limit: 10,
    },
  });

  const onEndReached = () => {
    const { favouritePosts } = data || {};
    if (loading || !favouritePosts?.pageInfo?.afterCursor) {
      return;
    }

    fetchMore({
      variables: {
        afterCursor: favouritePosts.pageInfo.afterCursor,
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
      <Header
        title={'Favorites'}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
      <View style={{ flex: 1 }}>
        {data?.favouritePosts?.data?.length ? (
          <View style={{ flex: 1 }}>
            <FlashList
              data={data.favouritePosts.data}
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
          <View style={styles.noPosts}>
            <Image source={Images.noPosts} />
            <Text>You haven't added anything to your favorites yet</Text>
          </View>
        )}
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
