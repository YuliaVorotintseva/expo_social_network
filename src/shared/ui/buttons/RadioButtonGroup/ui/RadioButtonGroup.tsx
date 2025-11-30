import { FC } from 'react';
import { View, Text, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { GenderType } from '~/shared/types/api-types';

import styles from './styles';

type RadioOption = {
  label: string;
  value: GenderType;
};

type RadioButtonGroupProps = {
  options: RadioOption[];
  selectedValue: string;
  onValueChange: (value: GenderType) => void;
};

export const RadioButtonGroup: FC<RadioButtonGroupProps> = ({
  options,
  selectedValue,
  onValueChange,
}) => {
  return (
    <View style={styles.container}>
      {options.map(option => (
        <Pressable
          key={option.value}
          onPress={() => onValueChange(option.value)}
          style={styles.option}
        >
          {selectedValue === option.value ? (
            <MaterialIcons
              name="radio-button-checked"
              size={24}
              color="#131313"
            />
          ) : (
            <MaterialIcons
              name="radio-button-unchecked"
              size={24}
              color="#131313"
            />
          )}
          <Text style={styles.label}>{option.label}</Text>
        </Pressable>
      ))}
    </View>
  );
};
