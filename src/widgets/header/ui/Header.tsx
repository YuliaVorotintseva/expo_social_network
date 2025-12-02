import { FC } from 'react';
import { Text, View, Pressable, Image } from 'react-native';

import { useGetInfoAboutMeQuery } from '~/shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import { UserIcon } from '~/shared/icons/UserIcon';

import styles from './styles';
import { useSettings } from '~/shared/lib/SettingsContext/useSettings';

export const Header: FC<{ title: string }> = ({ title }) => {
  const { data: user } = useGetInfoAboutMeQuery();
  const { setIsSettingsOpen } = useSettings();

  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>{title}</Text>
      <Pressable
        style={styles.profileBtn}
        onPress={() => setIsSettingsOpen(true)}
      >
        {user?.userMe.avatarUrl ? (
          <Image source={{ uri: user.userMe.avatarUrl }} />
        ) : (
          <UserIcon width={24} />
        )}
      </Pressable>
    </View>
  );
};
