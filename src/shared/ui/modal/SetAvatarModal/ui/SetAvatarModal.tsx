import { FC } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

type SetAvatarModalProps = {
  isVisible: boolean;
  onClose: () => void;
  openCamera: () => void;
  pickImage: () => void;
  deleteAvatar: () => void;
};

export const SetAvatarModal: FC<SetAvatarModalProps> = ({
  isVisible,
  onClose,
  pickImage,
  deleteAvatar,
  openCamera,
}) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View>
            <Pressable
              onPress={openCamera}
              style={[styles.btn, styles.photoBtn]}
            >
              <Text style={styles.btnText}>Take a photo</Text>
            </Pressable>
            <Pressable
              onPress={pickImage}
              style={[styles.btn, styles.libraryBtn]}
            >
              <Text style={styles.btnText}>Choose from the library</Text>
            </Pressable>
            <Pressable
              onPress={deleteAvatar}
              style={[styles.btn, styles.deleteBtn]}
            >
              <Text style={styles.deleteBtnText}>Delete photo</Text>
            </Pressable>
          </View>

          <View>
            <Pressable onPress={onClose} style={[styles.btn, styles.cancelBtn]}>
              <Text style={styles.btnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
