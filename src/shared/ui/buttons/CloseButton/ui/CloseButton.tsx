import { FC } from 'react';
import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { CloseIcon } from '~/shared/icons/CloseIcon';

export const CloseButton: FC = () => {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.back()}
      style={{ position: 'absolute', right: 0 }}
    >
      <CloseIcon />
    </Pressable>
  );
};
