import { FC } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';

import { PostModel } from '~/shared/types/api-types';
import DeleteButton from '~/shared/ui/buttons/DeleteButton';
import PostCard from '../../PostCard';

type MyPostCardProps = {
  post: PostModel;
  onPress: () => void;
  onDelete: () => void;
};

export const MyPostCard: FC<MyPostCardProps> = ({
  post,
  onPress,
  onDelete,
}) => (
  <Swipeable
    renderRightActions={() => (
      <View style={{ width: 40 }}>
        <View style={{ transform: [{ translateX: -80 }] }}>
          <DeleteButton onPress={onDelete} />
        </View>
      </View>
    )}
    overshootRight={false}
    rightThreshold={40}
  >
    <TouchableOpacity onPress={onPress}>
      <PostCard post={post} />
    </TouchableOpacity>
  </Swipeable>
);
