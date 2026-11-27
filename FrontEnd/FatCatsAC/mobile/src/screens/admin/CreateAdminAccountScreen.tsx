import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Button from '../../components/Button';
import Input from '../../components/Input';
import PasswordInput from '../../components/PasswordInput';
import ScreenHeader from '../../components/ScreenHeader';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing } from '../../theme';

export default function CreateAdminAccountScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [fullName, setFullName] = useState('Lerato Dlamini');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const matches = confirmPassword.length > 0 && confirmPassword === password;
  const isValid = fullName.trim().length > 0 && password.length >= 8 && matches;

  const create = () => {
    if (!isValid) return;
    login('admin');
    router.replace('/admin-account-activated');
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="light" />
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Set Up Your Account" subtitle="Fat Cats AC Admin Portal" onBack={() => router.replace('/admin-accept-invitation')} />
        <View style={styles.body}>
          <Input label="Full Name" value={fullName} onChangeText={setFullName} autoCapitalize="words" />
          <PasswordInput label="Password" placeholder="Min 8 characters" value={password} onChangeText={setPassword} />
          <PasswordInput
            label="Confirm Password"
            placeholder="Repeat password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            status={confirmPassword ? (matches ? 'success' : 'error') : 'default'}
            errorMessage="Passwords don't match"
          />
          <View style={{ marginTop: spacing.xs }}>
            <Button title="Create Account" onPress={create} disabled={!isValid} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  body: { padding: spacing.lg, gap: spacing.base },
});