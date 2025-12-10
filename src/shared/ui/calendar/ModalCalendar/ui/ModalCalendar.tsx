import { Modal, Pressable, Text, View } from 'react-native';
import { DatePicker } from 'react-native-wheel-pick';

import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

type CalendarModalProps = {
  visible: boolean;
  selectedDate?: string;
  onDateSelect: (date: string) => void;
  onClose: () => void;
};

export const CalendarModal = ({
  visible,
  onDateSelect,
  onClose,
}: CalendarModalProps) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <Modal
      transparent={true}
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.calendar}>
            <View style={styles.header}>
              <Text style={styles.title}>Pick the date of your birth</Text>
            </View>

            <DatePicker
              order="D-M-Y"
              style={styles.datepicker}
              minimumDate={new Date('1925-01-01')}
              maximumDate={new Date()}
              onDateChange={(date: any) => onDateSelect(date.dateString)}
            />
          </View>

          <View>
            <Pressable onPress={onClose} style={styles.confirmBtn}>
              <Text style={styles.confirmBtnText}>Confirm</Text>
            </Pressable>
            <Pressable onPress={onClose} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
