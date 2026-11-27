import { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect, useRouter } from 'expo-router';
import Button from '../../components/Button';
import DateField from '../../components/DateField';
import Input from '../../components/Input';
import ScreenHeader from '../../components/ScreenHeader';
import SelectField from '../../components/SelectField';
import UploadProofBox from '../../components/UploadProofBox';
import { useMembership } from '../../context/MembershipContext';
import { memberMembership } from '../../data/member';
import { colors, radius, spacing, typography } from '../../theme';
import { formatShortDate } from '../../utils/date';

const MAX_PROOF_SIZE = 10 * 1024 * 1024; // 10 MB
const yearOptions = [
  String(memberMembership.renewalYear),
  String(memberMembership.year),
];

type PopForm = {
  year: string;
  paymentDate: Date | null;
  amount: string;
  reference: string;
};

const emptyForm: PopForm = {
  year: yearOptions[0],
  paymentDate: null,
  amount: '',
  reference: '',
};

export default function SubmitPOPScreen() {
  const router = useRouter();
  const { setStatus } = useMembership();

  const [form, setForm] = useState<PopForm>(emptyForm);
  const [proofName, setProofName] = useState<string | null>(null);
  const [proofError, setProofError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setForm(emptyForm);
        setProofName(null);
        setProofError('');
        setSubmitted(false);
      };
    }, [])
  );

  const update = (changes: Partial<PopForm>) =>
    setForm((current) => ({ ...current, ...changes }));

  const canSubmit =
    form.paymentDate !== null &&
    form.amount.trim().length > 0 &&
    !Number.isNaN(Number(form.amount.replace(/[^0-9.]/g, ''))) &&
    form.reference.trim().length > 0 &&
    proofName !== null;

  const pickProof = async () => {
    try {
      const picked = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
      });

      if (picked.canceled) return;

      const file = picked.assets[0];
      if (file.size !== undefined && file.size > MAX_PROOF_SIZE) {
        setProofError('That file is larger than 10MB. Please choose a smaller one.');
        return;
      }

      setProofError('');
      setProofName(file.name);
    } catch {
      setProofError('Could not open the file. Please try again.');
    }
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    setStatus('pop-pending');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <View style={styles.root}>
        <StatusBar style="dark" />

        <ScrollView
          contentContainerStyle={styles.successContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.successCircle}>
            <Feather name="clock" size={36} color={colors.amber} />
          </View>

          <Text accessibilityRole="header" style={styles.successTitle}>
            Payment Submitted!
          </Text>
          <Text style={styles.successBody}>
            Your Proof of Payment has been submitted and is waiting for
            verification by Fat Cats administration.
          </Text>

          <View style={styles.summaryCard}>
            <View style={styles.summaryIcon}>
              <Feather name="clock" size={20} color={colors.amber} />
            </View>
            <View style={styles.summaryText}>
              <Text style={styles.summaryTitle}>POP Pending Verification</Text>
              <Text style={styles.summaryMeta}>
                {form.year} Membership · {proofName}
              </Text>
            </View>
          </View>

          <View style={styles.fullWidth}>
            <Button
              title="View Membership"
              onPress={() => router.navigate('/member-membership')}
            />
          </View>

          <Pressable
            onPress={() => router.navigate('/member-home')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
            style={styles.homeLink}
          >
            <Text style={styles.homeLinkText}>Back to Home</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />

      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Submit Proof of Payment"
          subtitle="Upload your EFT confirmation"
          onBack={() => router.replace('/member-membership-payment')}
        />

        <View style={styles.form}>
          <View style={styles.twoColumns}>
            <View style={styles.column}>
              <SelectField
                label="Membership Year"
                value={form.year}
                options={yearOptions}
                onChange={(year) => update({ year })}
              />
            </View>

            <View style={styles.column}>
              <DateField
                label="Payment Date"
                value={form.paymentDate}
                onChange={(date) => update({ paymentDate: date })}
                maximumDate={new Date()}
                startDate={new Date()}
              />
            </View>
          </View>

          <View style={styles.twoColumns}>
            <View style={styles.column}>
              <Input
                label="Amount Paid"
                placeholder="e.g. R450"
                value={form.amount}
                onChangeText={(text) => update({ amount: text })}
                keyboardType="default"
              />
            </View>

            <View style={styles.column}>
              <Input
                label="Payment Reference"
                placeholder="Your ref number"
                value={form.reference}
                onChangeText={(text) => update({ reference: text })}
                autoCapitalize="characters"
              />
            </View>
          </View>

          <UploadProofBox
            label="Upload Proof of Payment"
            required
            title="Upload EFT confirmation"
            fileName={proofName}
            onPress={pickProof}
            error={proofError}
          />

          <View style={styles.submitWrapper}>
            <Button title="Submit POP" onPress={handleSubmit} disabled={!canSubmit} />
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

  form: {
    padding: spacing.lg,
    gap: spacing.base,
  },

  twoColumns: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  column: {
    flex: 1,
  },

  submitWrapper: {
    marginTop: spacing.xs,
  },

  // ----- Success -----
  successContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.xl,
  },

  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.amberBackground,
    borderWidth: 2,
    borderColor: colors.amberBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },

  successTitle: {
    ...typography.headerTitle,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },

  successBody: {
    ...typography.secondary,
    lineHeight: 22,
    color: colors.textMuted,
    textAlign: 'center',
    maxWidth: 280,
  },

  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    width: '100%',
    padding: spacing.base,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.amberBackground,
    shadowColor: colors.cardShadowLight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },

  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.amberBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryText: {
    flex: 1,
  },

  summaryTitle: {
    ...typography.statusTitle,
    color: colors.text,
  },

  summaryMeta: {
    ...typography.small,
    color: colors.textMuted,
  },

  fullWidth: {
    alignSelf: 'stretch',
  },

  homeLink: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
  },

  homeLinkText: {
    ...typography.secondaryMedium,
    color: colors.textMuted,
  },
});