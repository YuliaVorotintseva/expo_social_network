import { FC, useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import styles from './styles';
import ShowPasswordButton from '../../../buttons/ShowPasswordButton';

type PasswordInputProps = {
  field: any;
  error?: string;
  label: string;
  placeholder: string;
};

export const PasswordInput: FC<PasswordInputProps> = ({
  field,
  error,
  label,
  placeholder,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <View>
        <TextInput
          placeholder={placeholder}
          onBlur={field.onBlur}
          onChangeText={field.onChange}
          value={field.value}
          secureTextEntry={!showPassword}
          style={styles.input}
        />
        <ShowPasswordButton
          showPassword={showPassword}
          onPress={() => setShowPassword(!showPassword)}
          isValid={!error}
        />
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};
