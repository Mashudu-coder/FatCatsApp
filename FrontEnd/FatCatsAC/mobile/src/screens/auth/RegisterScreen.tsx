import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import Input from '../../components/Input';
import PasswordInput from '../../components/PasswordInput';
import RunnerIcon from '../../components/RunnerIcon';
import SelectField from '../../components/SelectField';
import { useAuth } from '../../context/AuthContext';
import { regionOptions } from '../../data/membership';
import { colors, radius, spacing, typography } from '../../theme';
import {
  confirmPasswordStatus,
  emptyRegistration,
  isRegisterValid,
} from './registerForm';
import type { RegisterForm } from './registerForm';

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { login } = useAuth();

  const [form, setForm] = useState<RegisterForm>(emptyRegistration);

  const canSubmit = isRegisterValid(form);

  // Send only what changed, and merge it into the form
  const updateForm = (changes: Partial<RegisterForm>) => {
    setForm((current) => ({ ...current, ...changes }));
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // Prototype only: a new account is always a Member.
  // Later, the backend creates the account and decides the role.
  const handleCreateAccount = () => {
    if (!canSubmit) return;
    login('member');
    router.replace('/member-home');
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
      >
        {/* HEADER */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 0.7, y: 1 }}
          style={[
            styles.header,
            { paddingTop: Math.max(spacing.huge, insets.top + spacing.base) },
          ]}
        >
          <Pressable
            onPress={goBack}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={20} color={colors.whiteMuted} />
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          <Text accessibilityRole="header" style={styles.title}>
            Join Fat Cats AC
          </Text>
          <Text style={styles.subtitle}>Create your member account</Text>

          {/* Faded runner icon (decorative) */}
          <View style={styles.decorativeIcon} pointerEvents="none">
            <RunnerIcon size={80} />
          </View>
        </LinearGradient>

        {/* FORM */}
        <View style={styles.form}>
          <View style={styles.nameRow}>
            <View style={styles.half}>
              <Input
                label="First Name"
                placeholder="Lifa"
                value={form.firstName}
                onChangeText={(text) => updateForm({ firstName: text })}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.half}>
              <Input
                label="Surname"
                placeholder="Dlamini"
                value={form.surname}
                onChangeText={(text) => updateForm({ surname: text })}
                autoCapitalize="words"
              />
            </View>
          </View>

          <Input
            label="Email Address"
            placeholder="lifa@example.co.za"
            value={form.email}
            onChangeText={(text) => updateForm({ email: text })}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Phone Number"
            placeholder="082 441 7823"
            value={form.phone}
            onChangeText={(text) => updateForm({ phone: text })}
            keyboardType="phone-pad"
          />

          <SelectField
            label="Region"
            placeholder="Select region…"
            value={form.region}
            options={regionOptions}
            onChange={(region) => updateForm({ region })}
          />

          <Input
            label="Membership Number (Optional)"
            placeholder="FAC-2026-XXXX"
            value={form.membershipNumber}
            onChangeText={(text) => updateForm({ membershipNumber: text })}
            autoCapitalize="characters"
            autoCorrect={false}
          />

          <PasswordInput
            label="Password"
            placeholder="Min 8 characters"
            value={form.password}
            onChangeText={(text) => updateForm({ password: text })}
          />

          <PasswordInput
            label="Confirm Password"
            placeholder="Repeat password"
            value={form.confirmPassword}
            onChangeText={(text) => updateForm({ confirmPassword: text })}
            status={confirmPasswordStatus(form)}
            errorMessage="Passwords don't match"
          />

          {/* Member account notice */}
          <View style={styles.notice}>
            <Feather
              name="lock"
              size={16}
              color={colors.primary}
              style={styles.noticeIcon}
            />
            <Text style={styles.noticeText}>
              This creates a <Text style={styles.noticeBold}>Member</Text>{' '}
              account. Admin access requires a separate invitation from an
              authorised administrator.
            </Text>
          </View>

          <View style={styles.buttonWrapper}>
            <Button
              title="Create Account"
              onPress={handleCreateAccount}
              disabled={!canSubmit}
            />
          </View>

          <Pressable
            onPress={() => router.push('/login')}
            accessibilityRole="button"
            accessibilityLabel="Already a member? Sign In"
            style={[
              styles.signInRow,
              { paddingBottom: spacing.base + insets.bottom },
            ]}
          >
            <Text style={styles.signInText}>
              Already a member?{' '}
              <Text style={styles.signInAccent}>Sign In</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    flexGrow: 1,
  },

  // ----- Header -----
  header: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    overflow: 'hidden',
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.base,
  },

  backText: {
    ...typography.secondary,
    color: colors.whiteMuted,
  },

  title: {
    ...typography.screenTitle,
    color: colors.white,
  },

  subtitle: {
    ...typography.secondary,
    color: colors.whiteSoft,
    marginTop: spacing.xs,
  },

  decorativeIcon: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    opacity: 0.1,
  },

  // ----- Form -----
  form: {
    flex: 1,
    padding: spacing.xl,
    gap: spacing.base,
    backgroundColor: colors.background,
  },

  nameRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  half: {
    flex: 1,
  },

  // ----- Notice -----
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.noticeBackground,
    borderWidth: 1,
    borderColor: colors.noticeBorder,
  },

  noticeIcon: {
    marginTop: 2,
  },

  noticeText: {
    ...typography.small,
    lineHeight: 18,
    color: colors.primaryDark,
    flex: 1,
  },

  noticeBold: {
    ...typography.smallBold,
  },

  // ----- Button and link -----
  buttonWrapper: {
    marginTop: spacing.xs,
  },

  signInRow: {
    alignItems: 'center',
  },

  signInText: {
    ...typography.secondary,
    color: colors.textMuted,
    textAlign: 'center',
  },

  signInAccent: {
    ...typography.secondarySemiBold,
    color: colors.primary,
  },
});