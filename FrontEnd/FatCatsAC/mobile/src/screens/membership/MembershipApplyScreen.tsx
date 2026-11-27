import { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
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
import StepIndicator from '../../components/StepIndicator';
import { colors, spacing, typography } from '../../theme';
import {
  applicationStepTitles,
  emptyApplication,
  isStepComplete,
} from './applicationForm';
import type { ApplicationForm } from './applicationForm';
import ClubDetailsStep from './steps/ClubDetailsStep';
import EmergencyContactStep from './steps/EmergencyContactStep';
import PersonalDetailsStep from './steps/PersonalDetailsStep';

export default function MembershipApplyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  const [step, setStep] = useState(0); // 0, 1 or 2
  const [form, setForm] = useState<ApplicationForm>(emptyApplication);

  const totalSteps = applicationStepTitles.length;
  const isLastStep = step === totalSteps - 1;
  const canContinue = isStepComplete(step, form);

  // Steps send only what changed, and we merge it into the form
  const updateForm = (changes: Partial<ApplicationForm>) => {
    setForm((current) => ({ ...current, ...changes }));
  };

  // Go back one step, or leave the form from the first step
  const handleBack = () => {
    Keyboard.dismiss();

    if (step > 0) {
      setStep(step - 1);
      return;
    }

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/membership-intro');
    }
  };

  const handleContinue = () => {
    if (!canContinue) return;
    Keyboard.dismiss();

    if (isLastStep) {
      // Later this will send the application to the API.
      // "replace" means the Back button cannot return to the form.
      router.replace('/membership-submitted');
    } else {
      setStep(step + 1);
    }
  };

  // Scroll to the top every time the step changes
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [step]);

  // Android Back button: go to the previous step instead of leaving the form
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (step > 0) {
          setStep((current) => current - 1);
          return true; // we handled it
        }
        return false; // first step: let the phone go back as usual
      }
    );

    return () => subscription.remove();
  }, [step]);

  return (
    <KeyboardAvoidingView style={styles.root} behavior="padding">
      <StatusBar style="light" />

      {/* HEADER (fixed) */}
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[
          styles.header,
          { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.base) },
        ]}
      >
        <Pressable
          onPress={handleBack}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={step === 0 ? 'Cancel' : 'Back'}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={20} color={colors.whiteMuted} />
          <Text style={styles.backText}>{step === 0 ? 'Cancel' : 'Back'}</Text>
        </Pressable>

        <Text accessibilityRole="header" style={styles.title}>
          Membership Application
        </Text>
        <Text style={styles.subtitle}>{applicationStepTitles[step]}</Text>

        <View style={styles.indicator}>
          <StepIndicator currentStep={step} totalSteps={totalSteps} />
        </View>
      </LinearGradient>

      {/* FORM (only this part scrolls) */}
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {step === 0 && <PersonalDetailsStep form={form} onChange={updateForm} />}
        {step === 1 && <ClubDetailsStep form={form} onChange={updateForm} />}
        {step === 2 && (
          <EmergencyContactStep form={form} onChange={updateForm} />
        )}
      </ScrollView>

      {/* FOOTER (fixed) */}
      <View
        style={[
          styles.footer,
          { paddingBottom: spacing.lg + insets.bottom },
        ]}
      >
        <Button
          title={isLastStep ? 'Submit Application' : 'Continue'}
          onPress={handleContinue}
          disabled={!canContinue}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // ----- Header -----
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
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
    ...typography.headerTitle,
    color: colors.white,
  },

  subtitle: {
    ...typography.secondary,
    color: colors.whiteMuted,
    marginTop: 2,
  },

  indicator: {
    marginTop: spacing.base,
  },

  // ----- Form -----
  scroll: {
    flex: 1,
  },

  scrollContent: {
    padding: spacing.lg,
    // a little extra room so the ring around the last field is not cut off
    paddingBottom: spacing.xl,
  },

  // ----- Footer -----
  footer: {
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});