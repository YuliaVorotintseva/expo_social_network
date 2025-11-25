import { FC } from 'react';
import { Pressable, View } from 'react-native';

import { ShowPasswordIcon } from '../../../../icons/ShowPasswordIcon';
import { HidePasswordIcon } from '../../../../icons/HidePasswordIcon';

import styles from './styles';

type ShowPasswordButtonProps = {
  showPassword: boolean;
  onPress: () => void;
  isValid: boolean;
};

export const ShowPasswordButton: FC<ShowPasswordButtonProps> = ({
  showPassword,
  onPress,
  isValid,
}) => (
  <View style={styles.container}>
    <Pressable onPress={onPress} style={styles.content}>
      {showPassword ? (
        <ShowPasswordIcon isValid={isValid} />
      ) : (
        <HidePasswordIcon isValid={isValid} />
      )}
    </Pressable>
  </View>
);
