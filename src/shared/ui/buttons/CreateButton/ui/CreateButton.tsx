import { FC } from 'react';
import { Link } from 'expo-router';
import { View } from 'react-native';

import { CreateIcon } from '~/shared/icons/CreateIcon';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

export const CreateButton: FC = () => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.content}>
      <Link href="create-post">
        <CreateIcon />
      </Link>
    </View>
  );
};
