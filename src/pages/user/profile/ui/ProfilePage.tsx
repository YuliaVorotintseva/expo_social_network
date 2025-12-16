import { FC, useState } from 'react';
import { Controller } from 'react-hook-form';
import {
  Image,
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

import { CalendarModal } from '~/shared/ui/calendar/ModalCalendar/ui/ModalCalendar';
import { useEditProfileActions } from '../modal/useEditProfileActions';
import { UserIcon } from '~/shared/icons/UserIcon';
import BackButton from '~/shared/ui/buttons/BackButton';
import RadioButtonGroup from '~/shared/ui/buttons/RadioButtonGroup';
import UploadImageButton from '~/shared/ui/buttons/UploadImageButton';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';
import Styles from '~/shared/styles';
import SetAvatarModal from '~/shared/ui/modal/SetAvatarModal';

export const ProfilePage: FC = () => {
  const [isSetAvatarModalVisible, setIsSetAvatarModalVisible] = useState(false);
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const {
    control,
    isDirty,
    isSubmitting,
    openCamera,
    pickImage,
    deleteAvatar,
    onSubmit,
    avatarUrl,
    error,
  } = useEditProfileActions();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <BackButton />
            <Text style={styles.title}>Profile</Text>
            <Pressable
              onPress={onSubmit}
              style={[
                styles.confirmBtn,
                {
                  borderBottomColor:
                    isDirty && !isSubmitting
                      ? Styles[theme].BorderDefault
                      : Styles[theme].BgPrimary,
                },
              ]}
              disabled={!isDirty || isSubmitting}
            >
              <Text
                style={[
                  styles.confirmBtnText,
                  {
                    color:
                      isDirty && !isSubmitting
                        ? Styles[theme].TextPositive
                        : Styles[theme].TextTertiary,
                  },
                ]}
              >
                Done
              </Text>
            </Pressable>
          </View>

          <View style={styles.content}>
            <View style={styles.formInputs}>
              <View style={styles.uploadImgArea}>
                {avatarUrl ? (
                  <Image
                    source={{ uri: avatarUrl }}
                    style={styles.previewImage}
                  />
                ) : (
                  <UserIcon width={92} />
                )}
                <UploadImageButton
                  onPress={() => setIsSetAvatarModalVisible(true)}
                />
              </View>

              <Text style={styles.text}>Personal info</Text>
              <Controller
                name="firstName"
                control={control}
                render={({
                  field: { onBlur, onChange, value },
                  fieldState: { error },
                }) => (
                  <View>
                    <Text style={styles.label}>First name</Text>
                    <TextInput
                      placeholder="Enter your first name"
                      placeholderTextColor={Styles[theme].TextSecondary}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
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
                name="lastName"
                control={control}
                render={({
                  field: { onBlur, onChange, value },
                  fieldState: { error },
                }) => (
                  <View>
                    <Text style={styles.label}>Last name</Text>
                    <TextInput
                      placeholder="Enter your last name"
                      placeholderTextColor={Styles[theme].TextSecondary}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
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
                name="middleName"
                control={control}
                render={({
                  field: { onBlur, onChange, value },
                  fieldState: { error },
                }) => (
                  <View>
                    <Text style={styles.label}>Surname</Text>
                    <TextInput
                      placeholder="Enter your surname"
                      placeholderTextColor={Styles[theme].TextSecondary}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      autoCapitalize="none"
                      style={styles.input}
                    />
                    {!!error && (
                      <Text style={styles.error}>{error.message}</Text>
                    )}
                  </View>
                )}
              />
            </View>

            <View style={styles.formInputs}>
              <Controller
                name="gender"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <View>
                    <Text style={styles.text}>Gender</Text>
                    <RadioButtonGroup
                      options={[
                        { label: 'Male', value: 'MALE' },
                        { label: 'Female', value: 'FEMALE' },
                      ]}
                      selectedValue={value}
                      onValueChange={onChange}
                    />
                  </View>
                )}
              />
            </View>

            <View style={styles.formInputs}>
              <Controller
                name="birthDate"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <View>
                    <Text style={styles.text}>Date of birth</Text>
                    <CalendarModal
                      visible={isCalendarVisible}
                      onDateSelect={onChange}
                      onClose={() => setIsCalendarVisible(false)}
                    />

                    <Pressable onPress={() => setIsCalendarVisible(true)}>
                      <Text style={styles.label}>B-day</Text>
                      <TextInput
                        placeholder="Enter B-day"
                        placeholderTextColor={Styles[theme].TextSecondary}
                        value={value}
                        autoCapitalize="none"
                        style={styles.input}
                        editable={false}
                      />
                    </Pressable>
                  </View>
                )}
              />
            </View>

            <View style={styles.formInputs}>
              <Text style={styles.text}>Account info</Text>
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
                      placeholderTextColor={Styles[theme].TextSecondary}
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
                name="phone"
                control={control}
                render={({
                  field: { onBlur, onChange, value },
                  fieldState: { error },
                }) => (
                  <View>
                    <Text style={styles.label}>Phone number</Text>
                    <TextInput
                      placeholder="Enter your phone number"
                      placeholderTextColor={Styles[theme].TextSecondary}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      keyboardType="phone-pad"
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
                name="country"
                control={control}
                render={({
                  field: { onBlur, onChange, value },
                  fieldState: { error },
                }) => (
                  <View>
                    <Text style={styles.label}>Country</Text>
                    <TextInput
                      placeholder="Enter your country"
                      placeholderTextColor={Styles[theme].TextSecondary}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      autoCapitalize="none"
                      style={styles.input}
                    />
                    {!!error && (
                      <Text style={styles.error}>{error.message}</Text>
                    )}
                  </View>
                )}
              />
            </View>
          </View>
          <View>{!!error && <Text style={styles.error}>{error}</Text>}</View>
          {isSetAvatarModalVisible && (
            <SetAvatarModal
              isVisible={isSetAvatarModalVisible}
              onClose={() => setIsSetAvatarModalVisible(false)}
              openCamera={openCamera}
              pickImage={pickImage}
              deleteAvatar={deleteAvatar}
            />
          )}
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
