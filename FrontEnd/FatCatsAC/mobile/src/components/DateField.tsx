import { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatDate } from '../utils/date';
import { colors, radius, spacing, typography } from '../theme';

type DateFieldProps = {
  label: string;
  value: Date | null;
  onChange: (date: Date) => void;
  placeholder?: string;
  minimumDate?: Date;
  maximumDate?: Date;
  startDate?: Date; // where the picker starts when nothing is chosen yet
};

export default function DateField({
  label,
  value,
  onChange,
  placeholder = 'Select date',
  minimumDate = new Date(1920, 0, 1),
  maximumDate = new Date(), // nobody is born in the future
  startDate = new Date(2000, 0, 1),
}: DateFieldProps) {
  const [open, setOpen] = useState(false);
  const [tempDate, setTempDate] = useState<Date>(value ?? startDate);
  const insets = useSafeAreaInsets();

  const active = open || value !== null;

  const openPicker = () => {
    setTempDate(value ?? startDate);
    setOpen(true);
  };

  // ANDROID: the phone shows its own calendar pop-up
  const handleAndroidChange = (
    event: DateTimePickerEvent,
    selected?: Date
  ) => {
    setOpen(false);
    if (event.type === 'set' && selected) {
      onChange(selected);
    }
  };

  // iPHONE: spinner inside our bottom sheet, confirmed with "Done"
  const handleIosChange = (_event: DateTimePickerEvent, selected?: Date) => {
    if (selected) setTempDate(selected);
  };

  const confirmIos = () => {
    onChange(tempDate);
    setOpen(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View>
        {active && <View pointerEvents="none" style={styles.ring} />}

        <Pressable
          onPress={openPicker}
          accessibilityRole="button"
          accessibilityLabel={`${label}, ${value ? formatDate(value) : 'not selected'}`}
          accessibilityHint="Opens a date picker"
          style={[styles.field, active && styles.fieldActive]}
        >
          <Text
            numberOfLines={1}
            style={[styles.value, !value && styles.placeholder]}
          >
            {value ? formatDate(value) : placeholder}
          </Text>
          <Feather name="calendar" size={18} color={colors.textMuted} />
        </Pressable>
      </View>

      {/* ANDROID picker */}
      {open && Platform.OS === 'android' && (
        <DateTimePicker
          value={tempDate}
          mode="date"
          display="default"
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          onChange={handleAndroidChange}
        />
      )}

      {/* iPHONE picker in a bottom sheet */}
      {Platform.OS === 'ios' && (
        <Modal
          visible={open}
          transparent
          animationType="fade"
          onRequestClose={() => setOpen(false)}
        >
          <View style={styles.modalRoot}>
            <Pressable
              style={styles.overlay}
              onPress={() => setOpen(false)}
              accessibilityRole="button"
              accessibilityLabel="Close date picker"
            />

            <View
              style={[
                styles.sheet,
                { paddingBottom: spacing.base + insets.bottom },
              ]}
            >
              <View style={styles.sheetHeader}>
                <Pressable
                  onPress={() => setOpen(false)}
                  hitSlop={8}
                  accessibilityRole="button"
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>

                <Text style={styles.sheetTitle}>{label}</Text>

                <Pressable
                  onPress={confirmIos}
                  hitSlop={8}
                  accessibilityRole="button"
                >
                  <Text style={styles.doneText}>Done</Text>
                </Pressable>
              </View>

              <DateTimePicker
                value={tempDate}
                mode="date"
                display="spinner"
                themeVariant="light"
                minimumDate={minimumDate}
                maximumDate={maximumDate}
                onChange={handleIosChange}
              />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },

  label: {
    ...typography.fieldLabel,
    color: colors.textMuted,
  },

  field: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.white,
  },

  fieldActive: {
    borderColor: colors.primary,
  },

  value: {
    ...typography.input,
    flex: 1,
    color: colors.text,
  },

  placeholder: {
    color: colors.placeholder,
  },

  ring: {
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderWidth: 3,
    borderColor: colors.focusRing,
    borderRadius: radius.md + 3,
  },

  // ----- iPhone bottom sheet -----
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },

   overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlay,
  },

  sheet: {
    paddingTop: spacing.base,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.white,
  },

  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },

  sheetTitle: {
    ...typography.cardHeading,
    color: colors.text,
  },

  cancelText: {
    ...typography.bodyMedium,
    color: colors.textMuted,
  },

  doneText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
});