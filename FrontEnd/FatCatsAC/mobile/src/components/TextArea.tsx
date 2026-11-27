import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type TextAreaProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  optional?: boolean;
  numberOfLines?: number;
};

// Same look and behavior as Input, but for multi-line text
export default function TextArea({
  label,
  placeholder,
  value,
  onChangeText,
  optional = false,
  numberOfLines = 3,
}: TextAreaProps) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {optional ? <Text style={styles.optional}> (optional)</Text> : null}
      </Text>

      <View>
        {active && <View pointerEvents="none" style={styles.ring} />}

        <TextInput
          style={[
            styles.input,
            active && styles.inputActive,
            { minHeight: numberOfLines * 20 + spacing.base },
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          value={value}
          onChangeText={onChangeText}
          multiline
          numberOfLines={numberOfLines}
          textAlignVertical="top"
          accessibilityLabel={label}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </View>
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

  optional: {
    ...typography.fieldLabel,
    color: colors.lockIcon,
    textTransform: 'none',
  },

  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    color: colors.text,
    ...typography.input,
    lineHeight: 20,
  },

  inputActive: {
    borderColor: colors.primary,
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
});