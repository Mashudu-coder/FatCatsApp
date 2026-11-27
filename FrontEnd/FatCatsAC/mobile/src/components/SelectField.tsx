import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';

type SelectFieldProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select…',
}: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();

  // Same look as Input: crimson border when open or filled
  const active = open || value.length > 0;

  const choose = (option: string) => {
    onChange(option);
    setOpen(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View>
        {/* Soft glow ring, same as the Input component */}
        {active && <View pointerEvents="none" style={styles.ring} />}

        <Pressable
          onPress={() => setOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={`${label}, ${value || 'not selected'}`}
          accessibilityHint="Opens a list of options"
          style={[styles.field, active && styles.fieldActive]}
        >
          <Text
            numberOfLines={1}
            style={[styles.value, !value && styles.placeholder]}
          >
            {value || placeholder}
          </Text>
          <Feather name="chevron-down" size={18} color={colors.textMuted} />
        </Pressable>
      </View>

      {/* Bottom sheet with the options */}
      <Modal
        visible={open}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.modalRoot}>
          {/* Tapping the dark area closes the list */}
          <Pressable
            style={styles.overlay}
            onPress={() => setOpen(false)}
            accessibilityRole="button"
            accessibilityLabel="Close list"
          />

          <View
            style={[
              styles.sheet,
              { paddingBottom: spacing.base + insets.bottom },
            ]}
          >
            <Text style={styles.sheetTitle}>{label}</Text>

            <ScrollView bounces={false}>
              {options.map((option, index) => {
                const selected = option === value;
                const isLast = index === options.length - 1;

                return (
                  <Pressable
                    key={option}
                    onPress={() => choose(option)}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    style={({ pressed }) => [
                      styles.option,
                      !isLast && styles.optionDivider,
                      pressed && styles.optionPressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selected && styles.optionTextSelected,
                      ]}
                    >
                      {option}
                    </Text>
                    {selected && (
                      <Feather name="check" size={18} color={colors.primary} />
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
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

  // ----- Bottom sheet -----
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
    maxHeight: '70%',
    paddingTop: spacing.lg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.white,
  },

  sheetTitle: {
    ...typography.cardHeading,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
  },

  optionDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  optionPressed: {
    backgroundColor: colors.background,
  },

  optionText: {
    ...typography.body,
    color: colors.text,
  },

  optionTextSelected: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
});