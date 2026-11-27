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
import Svg, { Polygon } from 'react-native-svg';
import Button from '../../components/Button';
import Checkbox from '../../components/Checkbox';
import Input from '../../components/Input';
import PrototypeRoleButton from '../../components/PrototypeRoleButton';
import RunnerIcon from '../../components/RunnerIcon';
import { Role, useAuth } from '../../context/AuthContext';
import { colors, radius, spacing, typography } from '../../theme';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // Saves the role, then opens the right home screen.
  // "replace" means the Back button cannot return to the Login screen.
  const loginAs = (role: Role) => {
    login(role);
    router.replace(role === 'member' ? '/member-home' : '/admin-dashboard');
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

          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to Fat Cats AC</Text>

          {/* Faded runner icon (decorative) */}
          <View style={styles.decorativeIcon} pointerEvents="none">
            <RunnerIcon size={80} />
          </View>
        </LinearGradient>

        {/* FORM */}
        <View style={styles.form}>
          <Input
            label="Email Address"
            placeholder="you@example.co.za"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
            autoCapitalize="none"
            autoCorrect={false}
            rightElement={
              <Pressable
                onPress={() => setShowPass((current) => !current)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={
                  showPass ? 'Hide password' : 'Show password'
                }
              >
                <Feather
                  name={showPass ? 'eye-off' : 'eye'}
                  size={18}
                  color={colors.textMuted}
                />
              </Pressable>
            }
          />

          <View style={styles.rememberRow}>
            <Checkbox
              label="Remember me"
              checked={remember}
              onToggle={() => setRemember((current) => !current)}
            />

            <Pressable
              onPress={() => {
                // Not wired in Figma yet. Forgot Password screen comes later.
              }}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Forgot password?"
            >
              <Text style={styles.forgotText}>Forgot password?</Text>
            </Pressable>
          </View>

          <View style={styles.signInWrapper}>
            <Button title="Sign In" onPress={() => loginAs('member')} />
          </View>

          <Pressable
            onPress={() => router.push('/register')}
            accessibilityRole="button"
            accessibilityLabel="Don't have an account? Create Account"
            style={styles.signUpRow}
          >
            <Text style={styles.signUpText}>
              Don't have an account?{' '}
              <Text style={styles.signUpAccent}>Create Account</Text>
            </Text>
          </Pressable>
        </View>

        {/* PROTOTYPE LOGIN (demo only, removed before production) */}
        <View
          style={[
            styles.prototypePanel,
            { marginBottom: spacing.xl + insets.bottom },
          ]}
        >
          <View style={styles.prototypeHeader}>
            <Svg width={13} height={13} viewBox="0 0 24 24">
              <Polygon points="5,3 19,12 5,21" fill={colors.white} />
            </Svg>
            <Text style={styles.prototypeTitle}>Prototype Login</Text>
            <Text numberOfLines={1} style={styles.prototypeSubtitle}>
              Demo access — prototype only
            </Text>
          </View>

          <View style={styles.prototypeBody}>
            <PrototypeRoleButton
              role="member"
              title="Login as Member"
              subtitle="Running, events, membership"
              onPress={() => loginAs('member')}
            />
            <PrototypeRoleButton
              role="admin"
              title="Login as Admin"
              subtitle="Events, results, members, membership"
              onPress={() => loginAs('admin')}
            />
            <PrototypeRoleButton
              role="superAdmin"
              title="Login as Super Admin"
              subtitle="All admin features + Admin Management"
              onPress={() => loginAs('super-admin')}
            />
          </View>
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
    paddingBottom: spacing.xxxl,
    overflow: 'hidden',
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.xl,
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

  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  forgotText: {
    ...typography.secondaryMedium,
    color: colors.primary,
  },

  signInWrapper: {
    marginTop: spacing.xs,
  },

  signUpRow: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },

  signUpText: {
    ...typography.secondary,
    color: colors.textMuted,
    textAlign: 'center',
  },

  signUpAccent: {
    ...typography.secondarySemiBold,
    color: colors.primary,
  },

  // ----- Prototype login -----
  prototypePanel: {
    marginHorizontal: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    overflow: 'hidden',
  },

  prototypeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 10,
    paddingHorizontal: spacing.base,
    backgroundColor: colors.primary,
  },

  prototypeTitle: {
    ...typography.prototypeLabel,
    color: colors.white,
  },

  prototypeSubtitle: {
    ...typography.smallMedium,
    color: colors.whiteMuted,
    marginLeft: 'auto',
    flexShrink: 1,
    textAlign: 'right',
  },

  prototypeBody: {
    padding: spacing.md,
    gap: spacing.sm,
    backgroundColor: colors.prototypeBackground,
  },
});