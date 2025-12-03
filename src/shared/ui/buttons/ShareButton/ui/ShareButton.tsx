import { FC, useState } from 'react';
import { Pressable } from 'react-native';
import * as Sharing from 'expo-sharing';

import { ShareIcon } from '~/shared/icons/ShareIcon';
import { ENV } from '~/shared/config/env';

export const ShareButton: FC<{ postId: string }> = ({ postId }) => {
  const [isActive, setIsActive] = useState(false);

  const handlePress = async () => {
    await Sharing.shareAsync(`${ENV.REQUEST_URL}/post/${postId}`);
    setIsActive(prev => !prev);
  };

  return (
    <Pressable onPress={handlePress}>
      <ShareIcon isActive={isActive} />
    </Pressable>
  );
};
