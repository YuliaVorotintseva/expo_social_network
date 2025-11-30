import { FC } from 'react';
import { useRouter } from 'expo-router';
import { Image, Modal, Pressable, Text, View } from 'react-native';

import { useGetInfoAboutMeQuery } from '~/shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '~/shared/services/SecureStorageService';
import { useSettings } from '~/shared/lib/SettingsContext/useSettings';
import { LightThemeIcon } from '~/shared/icons/LightThemeIcon';
import { useAuth } from '~/shared/lib/AuthContext/useAuth';
import { ExitIcon } from '~/shared/icons/ExitIcon';
import { UserIcon } from '~/shared/icons/UserIcon';

import styles from './styles';

export const Settings: FC = () => {
  const router = useRouter();
  const { switchIsAuthenticated } = useAuth();
  const { isSettingsOpen, switchIsSettingsOpen } = useSettings();
  const { data: user } = useGetInfoAboutMeQuery();

  const handleGoToProfile = () => {
    router.replace('profile');
    switchIsSettingsOpen();
  };

  const handleLogout = async () => {
    await SecureStorageService.remove(SecureStorageServiceKeys.TOKEN);
    switchIsAuthenticated();
    switchIsSettingsOpen();
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isSettingsOpen}
      onRequestClose={switchIsSettingsOpen}
    >
      <Pressable style={styles.modalOverlay} onPress={switchIsSettingsOpen}>
        <View style={styles.modalContent}>
          <View style={styles.profileSettings}>
            <View style={styles.userInfo}>
              <View>
                {user?.userMe.avatarUrl ? (
                  <Image
                    source={{ uri: user.userMe.avatarUrl }}
                    style={styles.avatar}
                  />
                ) : (
                  <UserIcon width={24} />
                )}
              </View>
              <View>
                <Text style={styles.optionText}>
                  {(user?.userMe.firstName
                    ? user?.userMe.firstName
                    : 'unknown') +
                    ' ' +
                    (user?.userMe.lastName ? user?.userMe.lastName : 'unknown')}
                </Text>
              </View>
            </View>

            <View style={styles.options}>
              <Pressable onPress={handleGoToProfile} style={styles.option}>
                <UserIcon width={24} />
                <Text style={styles.optionText}>Profile</Text>
              </Pressable>

              <Pressable onPress={handleLogout} style={styles.option}>
                <ExitIcon />
                <Text style={styles.optionText}>Exit</Text>
              </Pressable>
            </View>
          </View>

          <View>
            <Pressable style={styles.option}>
              <LightThemeIcon />
              <Text style={styles.optionText}>Light theme</Text>
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};
