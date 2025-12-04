import { FC } from 'react';
import { useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';

import { useGetInfoAboutMeQuery } from '~/shared/api/graphql/users/endpoints/get-info-about-me/__generated__/GetInfoAboutMe.query';
import { LightThemeIcon } from '~/shared/icons/LightThemeIcon';
import { DarkThemeIcon } from '~/shared/icons/DarkThemeIcon';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { useAuth } from '~/shared/lib/AuthContext/useAuth';
import { ExitIcon } from '~/shared/icons/ExitIcon';
import { UserIcon } from '~/shared/icons/UserIcon';
import { getStyles } from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Settings: FC = () => {
  const router = useRouter();
  const { logout } = useAuth();
  const { toggleTheme, theme } = useTheme();
  const { data: user } = useGetInfoAboutMeQuery();
  const styles = getStyles(theme);

  const handleLogout = async () => {
    router.replace('/');
    await logout();
  };

  return (
    <Pressable style={styles.modalOverlay} onPress={() => router.back()}>
      <SafeAreaView style={styles.modalContent}>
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
                {(user?.userMe.firstName ? user?.userMe.firstName : 'unknown') +
                  ' ' +
                  (user?.userMe.lastName ? user?.userMe.lastName : 'unknown')}
              </Text>
            </View>
          </View>

          <View style={styles.options}>
            <Pressable
              onPress={() => router.replace('profile')}
              style={styles.option}
            >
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
          <Pressable style={styles.option} onPress={toggleTheme}>
            {theme === 'light' ? (
              <>
                <LightThemeIcon />
                <Text style={styles.optionText}>Light theme</Text>
              </>
            ) : (
              <>
                <DarkThemeIcon />
                <Text style={styles.optionText}>Dark theme</Text>
              </>
            )}
          </Pressable>
        </View>
      </SafeAreaView>
    </Pressable>
  );
};
