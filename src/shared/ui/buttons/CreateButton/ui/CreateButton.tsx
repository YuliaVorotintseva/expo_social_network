import { FC } from 'react';
import { Link } from 'expo-router';

import { CreateIcon } from '~/shared/icons/CreateIcon';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

export const CreateButton: FC = () => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <Link href="create-post" style={styles.link}>
      <CreateIcon />
    </Link>
  );
};
