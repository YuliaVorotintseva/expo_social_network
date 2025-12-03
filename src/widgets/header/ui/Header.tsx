import { FC } from 'react';
import { Text, View, Pressable, Image } from 'react-native';

import { useGetInfoAboutMeQuery } from '~/shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { UserIcon } from '~/shared/icons/UserIcon';
import { getStyles } from './styles';

type HeaderProps = {
  title: string;
  onOpenSettings: () => void;
};

export const Header: FC<HeaderProps> = ({ title, onOpenSettings }) => {
  const { data: user } = useGetInfoAboutMeQuery();
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>{title}</Text>
      <Pressable style={styles.profileBtn} onPress={onOpenSettings}>
        {user?.userMe.avatarUrl ? (
          <Image source={{ uri: user.userMe.avatarUrl }} />
        ) : (
          <UserIcon width={24} />
        )}
      </Pressable>
    </View>
  );
};
