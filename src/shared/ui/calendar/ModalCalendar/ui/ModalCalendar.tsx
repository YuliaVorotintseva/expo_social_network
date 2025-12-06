import { Modal, Pressable, Text, View } from 'react-native';
import { Calendar, CalendarProps } from 'react-native-calendars';
import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';
import Styles from '~/shared/styles';

type CalendarModalProps = {
  visible: boolean;
  selectedDate?: string;
  onDateSelect: (date: string) => void;
  onClose: () => void;
};

export const CalendarModal = ({
  visible,
  selectedDate,
  onDateSelect,
  onClose,
}: CalendarModalProps) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const handleDayPress: CalendarProps['onDayPress'] = day =>
    onDateSelect(day.dateString);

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

            <Calendar
              onDayPress={handleDayPress}
              markedDates={
                selectedDate
                  ? {
                      [selectedDate]: {
                        selected: true,
                        selectedTextColor: Styles[theme].TextPrimary,
                      },
                    }
                  : {}
              }
              theme={{
                selectedDayBackgroundColor: Styles[theme].BgPrimary,
                todayTextColor: Styles[theme].TextPrimary,
                dayTextColor: Styles[theme].TextSecondary,
                arrowColor: Styles[theme].TextPrimary,
              }}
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
