import { FC } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { NavigationProp } from '@react-navigation/native';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { AuthStackParamList } from '../../../../shared/config/navigationTypes';
import { defaultSignUpValues, SignUpFormData } from '../lib/form-resolver';
import PasswordInput from '../../../../shared/ui/inputs/PasswordInput';
import { SCREEN_NAMES } from '../../../../shared/config/screenNames';
import { useLogup } from '../model/useLogup';

import styles from './styles';
import { SignUpRequest } from '../../../../shared/types/api-types';

type LogUpPageProps = {
  navigation: NavigationProp<AuthStackParamList>;
};

export const LogUpPage: FC<LogUpPageProps> = ({ navigation }) => {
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
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.formInputs}>
              <Text style={styles.formText}>Registration</Text>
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
                    {!!error && (
                      <Text style={styles.error}>{error.message}</Text>
                    )}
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
              {!!error && <Text style={styles.error}>{error}</Text>}
            </View>
            <View style={styles.formBtns}>
              <View style={styles.signIn}>
                <Text>Already have an account?</Text>
                <Pressable
                  onPress={() => navigation.navigate('LogIn')}
                  style={styles.signinBtn}
                >
                  <Text style={styles.signinBtnText}>Log in</Text>
                </Pressable>
              </View>
              <Pressable
                onPress={onSubmit}
                style={[
                  styles.registrationBtn,
                  {
                    backgroundColor:
                      isDirty && !isSubmitting ? '#2A2A2A' : '#EBEBEB',
                  },
                ]}
                disabled={!isDirty || isSubmitting}
              >
                <Text style={styles.registrationBtnText}>Continue</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
