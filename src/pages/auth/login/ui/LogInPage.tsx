import React, { FC } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { NavigationProp } from '@react-navigation/native';
import {
  View,
  TextInput,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

import { AuthStackParamList } from '../../../../shared/config/navigationTypes';
import PasswordInput from '../../../../shared/ui/inputs/PasswordInput';
import { useLogin } from '../model/useLogin';

import styles from './styles';
import { SignInFormData, defaultSignInValues } from '../lib/form-resolver';
import { SignInRequest } from '../../../../shared/types/api-types';

type LogInPageProps = {
  navigation: NavigationProp<AuthStackParamList>;
};

export const LogInInPage: FC<LogInPageProps> = ({ navigation }) => {
  const { login, error } = useLogin();
  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm<SignInFormData>({
    defaultValues: defaultSignInValues,
  });

  const onSubmit = handleSubmit(async (input: SignInRequest) => {
    try {
      await login(input);
    } catch (error: unknown) {
      console.error(error);
    }
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.formInputs}>
            <Text style={styles.formText}>Log in</Text>
            <Text>You will be able to fully communicate</Text>
            <Controller
              name="email"
              control={control}
              render={({
                field: { onBlur, onChange, value },
                fieldState: { error },
              }) => (
                <View>
                  <Text style={styles.label}>E-mail</Text>
                  <TextInput
                    placeholder="Enter your e-mail"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={styles.input}
                  />
                  {!!error && <Text style={styles.error}>{error.message}</Text>}
                </View>
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <PasswordInput
                  field={field}
                  error={error?.message}
                  label="Password"
                  placeholder="Enter your password"
                />
              )}
            />
            {!!error && <Text style={styles.error}>{error}</Text>}
          </View>
          <View style={styles.formBtns}>
            <View style={styles.signUp}>
              <Text>No account?</Text>
              <Pressable
                onPress={() => navigation.navigate('LogUp')}
                style={styles.signupBtn}
              >
                <Text style={styles.signupBtnText}>Register</Text>
              </Pressable>
            </View>
            <Pressable
              onPress={onSubmit}
              style={[
                styles.confirmBtn,
                {
                  backgroundColor:
                    isDirty && !isSubmitting ? '#2A2A2A' : '#EBEBEB',
                },
              ]}
              disabled={!isDirty || isSubmitting}
            >
              <Text style={styles.confirmBtnText}>Confirm</Text>
            </Pressable>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
