import { useState } from 'react';
import { Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Input, { InputStatus } from './Input';
import { colors } from '../theme';

type PasswordInputProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  status?: InputStatus;
  errorMessage?: string;
};

// An Input that hides its text, with an eye button to show or hide it
export default function PasswordInput({
  label,
  placeholder,
  value,
  onChangeText,
  status,
  errorMessage,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      label={label}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={!visible}
      autoCapitalize="none"
      autoCorrect={false}
      status={status}
      errorMessage={errorMessage}
      rightElement={
        <Pressable
          onPress={() => setVisible((current) => !current)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
        >
          <Feather
            name={visible ? 'eye-off' : 'eye'}
            size={18}
            color={colors.textMuted}
          />
        </Pressable>
      }
    />
  );
}