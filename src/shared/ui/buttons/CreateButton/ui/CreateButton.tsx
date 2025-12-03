import { FC } from 'react';
import { Pressable } from 'react-native';

import { CreateIcon } from '~/shared/icons/CreateIcon';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

export const CreateButton: FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <Pressable onPress={onOpen} style={styles.content}>
      <CreateIcon />
    </Pressable>
  );
};
