import { FC } from 'react';
import { Pressable } from 'react-native';

import { CloseIcon } from '~/shared/icons/CloseIcon';

export const CloseButton: FC<{ onClose: () => void }> = ({ onClose }) => (
  <Pressable onPress={onClose} style={{ position: 'absolute', right: 0 }}>
    <CloseIcon />
  </Pressable>
);
