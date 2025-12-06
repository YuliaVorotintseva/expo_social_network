import { useState, FC } from 'react';
import { useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Share,
  Pressable,
} from 'react-native';
import { ENV } from '~/shared/config/env';

import { useGetPostByIdQuery } from '~/shared/api/graphql/posts/endpoints/get-post-by-id/__generated__/GetPostById.query';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';
import CloseButton from '~/shared/ui/buttons/CloseButton';
import { CopyIcon } from '~/shared/icons/CopyIcon';
import Images from '~/shared/images';
import { SafeAreaView } from 'react-native-safe-area-context';

const contacts = [
  { id: 1, name: 'Jenny W.', avatar: Images.avatar1 },
  { id: 2, name: 'Jason K.', avatar: Images.avatar2 },
  { id: 3, name: 'Sava N.', avatar: Images.avatar3 },
  { id: 4, name: 'Marvin M.', avatar: Images.avatar4 },
];

const socialApps = [
  { name: 'AirDrop', icon: Images.AirDrop },
  { name: 'Telegram', icon: Images.telegram },
  { name: 'VK', icon: Images.vk },
  { name: 'Instagram', icon: Images.instagram },
];

type ShareModalProps = {
  postId: string;
};

export const ShareModal: FC<ShareModalProps> = ({ postId }) => {
  const router = useRouter();
  const { data } = useGetPostByIdQuery({
    variables: {
      input: { id: postId },
    },
  });
  const [isCopied, setIsCopied] = useState(false);
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const postUrl = `${ENV.REQUEST_URL}/post/${postId}`;

  const copyLink = async () => {
    await Clipboard.setStringAsync(postUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const sharePost = async () => {
    try {
      const result = await Share.share({
        message: `${data?.post.title}\n${postUrl}`,
        url: postUrl,
        title: data?.post.title,
      });

      if (result.action === Share.sharedAction) {
        console.log('Success');
      }
    } catch (error: any) {
      console.error(error.message);
    }
  };

  return (
    <Pressable style={styles.modalOverlay} onPress={() => router.back()}>
      <SafeAreaView style={styles.modalContent}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.titleIcon}>{data?.post.title[0]}</Text>
            <Text style={styles.titleText}>{data?.post.title}</Text>
          </View>
          <View style={styles.closeBtn}>
            <CloseButton />
          </View>
        </View>
        <View style={styles.contactsRow}>
          {contacts.map(contact => (
            <View style={styles.contactItem} key={contact.id}>
              <View>
                <Image source={contact.avatar} style={styles.avatar} />
                <Image source={Images.discord} style={styles.discord} />
              </View>
              <Text style={styles.contactName}>{contact.name}</Text>
            </View>
          ))}
        </View>

        <View style={styles.socialAppsRow}>
          {socialApps.map(app => (
            <TouchableOpacity style={styles.socialAppItem} key={app.name}>
              <Image source={app.icon} style={styles.appIcon} />
              <Text style={styles.appName}>{app.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.copyLinkButton} onPress={copyLink}>
          <Text style={styles.copyLinkText}>
            {isCopied ? 'Coppied!' : 'Copy Link'}
          </Text>
          <CopyIcon />
        </TouchableOpacity>

        <TouchableOpacity style={styles.shareButton} onPress={sharePost}>
          <Text style={styles.shareButtonText}>Share</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </Pressable>
  );
};
