import { FC } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { defaultSignUpValues, SignUpFormData } from '../lib/form-resolver';
import PasswordInput from '../../../../shared/ui/inputs/PasswordInput';
import { SCREEN_NAMES } from '../../../../shared/config/screenNames';
import { SignUpRequest } from '../../../../shared/types/api-types';
import { useLogup } from '../model/useLogup';

import styles from '../../styles';

export const LogUpPage: FC = ({ navigation }: any) => {
  const { logup, error } = useLogup(() =>
    navigation.navigate(SCREEN_NAMES.SUCCESS),
  );
  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm<SignUpFormData>({
    defaultValues: defaultSignUpValues,
  });

  const onSubmit = handleSubmit(async (input: SignUpRequest) => {
    try {
      await logup(input);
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
          <View>
            <Text style={styles.title}>Join us</Text>
            <Text>You will be able to fully communicate</Text>
          </View>
          <View style={styles.formInputs}>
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
            <Controller
              name="passwordConfirm"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <PasswordInput
                  field={field}
                  error={error?.message}
                  label="Confirm password"
                  placeholder="Confirm your password"
                />
              )}
            />
            {!!error && <Text style={styles.error}>{error.message}</Text>}
          </View>
          <View style={styles.formBtns}>
            <View style={styles.auth}>
              <Text>Already have an account?</Text>
              <Pressable
                onPress={() => navigation.navigate('LogIn')}
                style={styles.authBtn}
              >
                <Text style={styles.authBtnText}>Log in</Text>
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
              <Text style={styles.confirmBtnText}>Continue</Text>
            </Pressable>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
