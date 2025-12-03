import { FC } from 'react';
import { Pressable } from 'react-native';

import { PhotoIcon } from '~/shared/icons/PhotoIcon';

import styles from './styles';

export const UploadImageButton: FC<{ onPress: () => void }> = ({ onPress }) => (
  <Pressable onPress={onPress} style={styles.content}>
    <PhotoIcon />
  </Pressable>
);
