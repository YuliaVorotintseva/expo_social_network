import { FC } from 'react';
import { Pressable } from 'react-native';

import { CreateIcon } from '~/shared/icons/CreateIcon';

import styles from './styles';

export const CreateButton: FC<{ onOpen: () => void }> = ({ onOpen }) => (
  <Pressable onPress={onOpen} style={styles.content}>
    <CreateIcon />
  </Pressable>
);
