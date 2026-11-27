import { ReactNode, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

// default = normal, success = green (for example passwords match), error = red
export type InputStatus = 'default' | 'success' | 'error';

type InputProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  rightElement?: ReactNode;
  status?: InputStatus;
  errorMessage?: string;
};

export default function Input({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize,
  autoCorrect,
  rightElement,
  status = 'default',
  errorMessage,
}: InputProps) {
  const [focused, setFocused] = useState(false);

  // Figma highlights the field when it has text.
  // We also highlight it while it is focused.
  const active = focused || value.length > 0;

  // Pick the border and glow ring color for the current state
  let borderColor: string = colors.border;
  let ringColor: string = colors.focusRing;

  if (status === 'error') {
    borderColor = colors.error;
    ringColor = colors.errorRing;
  } else if (status === 'success') {
    borderColor = colors.success;
    ringColor = colors.successRing;
  } else if (active) {
    borderColor = colors.primary;
  }

  const showRing = status !== 'default' || active;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View>
        {/* Soft glow ring around the field (does not change the layout) */}
        {showRing && (
          <View
            pointerEvents="none"
            style={[styles.ring, { borderColor: ringColor }]}
          />
        )}

        <TextInput
          style={[
            styles.input,
            { borderColor },
            rightElement ? styles.inputWithRight : null,
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          accessibilityLabel={label}
          accessibilityHint={errorMessage}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />

        {rightElement ? (
          <View style={styles.rightElement}>{rightElement}</View>
        ) : null}
      </View>

      {/* The message is text, so the error is not shown by color alone */}
      {status === 'error' && errorMessage ? (
        <Text
          style={styles.errorText}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {errorMessage}
        </Text>
      ) : null}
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

  input: {
    height: 52,
    borderWidth: 1,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.base,
    color: colors.text,
    ...typography.input,
  },

  // Leaves space on the right so text does not go under the eye button
  inputWithRight: {
    paddingRight: 48,
  },

  ring: {
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderWidth: 3,
    borderRadius: radius.md + 3,
  },

  rightElement: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // The container gap is 8. The -4 brings the message to 4px below the field.
  errorText: {
    ...typography.small,
    color: colors.error,
    marginTop: -spacing.xs,
  },
});