import { FC } from 'react';
import { Link } from 'expo-router';
import { Text, View, Image } from 'react-native';

import { useGetInfoAboutMeQuery } from '~/shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { UserIcon } from '~/shared/icons/UserIcon';
import { getStyles } from './styles';

type HeaderProps = {
  title: string;
};

export const Header: FC<HeaderProps> = ({ title }) => {
  const { data: user } = useGetInfoAboutMeQuery();
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>{title}</Text>
      <Link href="settings">
        {user?.userMe.avatarUrl ? (
          <Image
            source={{ uri: user.userMe.avatarUrl }}
            style={styles.profileBtn}
          />
        ) : (
          <UserIcon width={24} />
        )}
      </Link>
    </View>
  );
};
