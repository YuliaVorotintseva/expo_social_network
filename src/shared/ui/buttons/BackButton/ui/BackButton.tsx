import { FC } from 'react';
import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { BackIcon } from '~/shared/icons/BackIcon';

import styles from './styles';

export const BackButton: FC = () => {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.back()} style={styles.btn}>
      <BackIcon />
    </Pressable>
  );
};
