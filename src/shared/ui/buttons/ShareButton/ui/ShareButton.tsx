import { FC, useState } from 'react';
import { Pressable } from 'react-native';

import { ShareIcon } from '../../../../icons/ShareIcon';

import styles from './styles';

export const ShareButton: FC = () => {
  const [isActive, setIsActive] = useState(false);

  const handlePress = () => {
    setIsActive(prev => !prev);
  };

  return (
    <Pressable onPress={handlePress} style={styles.btn}>
      <ShareIcon isActive={isActive} />
    </Pressable>
  );
};
