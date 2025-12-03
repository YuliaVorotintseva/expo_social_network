import { FC } from 'react';
import { Pressable } from 'react-native';

import { PhotoIcon } from '~/shared/icons/PhotoIcon';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

export const UploadImageButton: FC<{ onPress: () => void }> = ({ onPress }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <Pressable onPress={onPress} style={styles.content}>
      <PhotoIcon />
    </Pressable>
  );
};
