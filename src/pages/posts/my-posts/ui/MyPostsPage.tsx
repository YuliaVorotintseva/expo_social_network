import { FC, useState } from 'react';
import { FlashList } from '@shopify/flash-list';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useFindMyPostsQuery } from '~/shared/api/graphql/posts/endpoints/find-my-posts/__generated__/FindMyPosts.query';
import { useDeletePostMutation } from '~/shared/api/graphql/posts/endpoints/delete-post/__generated__/DeletePost.mutation';
import { CreatePost } from '~/features/posts/create-post/ui/CreatePost';
import { PostModel } from '~/shared/types/api-types';
import CreateButton from '~/shared/ui/buttons/CreateButton';
import Settings from '~/widgets/settings';
import Header from '~/widgets/header';
import Images from '~/shared/images';
import MyPostCard from '~/entities/posts/MyPost';
import EditPost from '~/features/posts/edit-post';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

export const MyPostsPage: FC = () => {
  const [updatedPost, setUpdatedPost] = useState<PostModel | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [deletePostMutation] = useDeletePostMutation();
  const { data, loading, fetchMore } = useFindMyPostsQuery({
    variables: {
      limit: 10,
    },
  });
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const handleDelete = async (id: string) => {
    try {
      const response = await deletePostMutation({
        variables: { input: { id } },
      });
      if (!response.data?.postDelete.ok) {
        throw response.error;
      }
    } catch (error: any) {
      console.error(
        'An error occurred while deleting the post: ',
        error.message,
      );
    }
  };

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
      <Header title="My posts" onOpenSettings={() => setIsSettingsOpen(true)} />
      <View style={{ flex: 1 }}>
        {data?.myPosts?.data?.length ? (
          <View style={{ flex: 1 }}>
            <FlashList
              data={data.myPosts.data}
              estimatedItemSize={364}
              renderItem={({ item }) => (
                <MyPostCard
                  onDelete={() => handleDelete(item.id)}
                  onPress={() => {
                    setUpdatedPost(item);
                    setIsEditModalOpen(true);
                  }}
                  post={item}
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
            <Text>You haven't posted any posts yet</Text>
          </View>
        )}
        <CreateButton onOpen={() => setIsCreateModalOpen(true)} />
        <CreatePost
          isModalOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
        />
        <EditPost
          isModalOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          post={updatedPost!}
        />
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
