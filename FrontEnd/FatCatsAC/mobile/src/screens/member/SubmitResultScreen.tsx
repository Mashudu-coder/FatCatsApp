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
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Polyline } from 'react-native-svg';
import Button from '../../components/Button';
import DateField from '../../components/DateField';
import Input from '../../components/Input';
import SelectField from '../../components/SelectField';
import UploadProofBox from '../../components/UploadProofBox';
import { useResults } from '../../context/ResultsContext';
import { raceDistances } from '../../data/results';
import type { RaceResult } from '../../data/results';
import { colors, radius, spacing, typography } from '../../theme';
import { toIsoDate } from '../../utils/date';

const MAX_PROOF_SIZE = 10 * 1024 * 1024; // 10 MB

type SubmitResultForm = {
  race: string;
  date: Date | null;
  distance: string;
  time: string;
  overall: string;
  gender: string;
  ageCategory: string;
  raceNumber: string;
};

const emptyForm: SubmitResultForm = {
  race: '',
  date: null,
  distance: '',
  time: '',
  overall: '',
  gender: '',
  ageCategory: '',
  raceNumber: '',
};

export default function SubmitResultScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addResult } = useResults();

  const [form, setForm] = useState<SubmitResultForm>(emptyForm);
  const [proofName, setProofName] = useState<string | null>(null);
  const [proofError, setProofError] = useState('');
  const [submitted, setSubmitted] = useState<RaceResult | null>(null);

  // Start fresh every time the member leaves this screen
  useFocusEffect(
    useCallback(() => {
      return () => {
        setForm(emptyForm);
        setProofName(null);
        setProofError('');
        setSubmitted(null);
      };
    }, [])
  );

  const update = (changes: Partial<SubmitResultForm>) => {
    setForm((current) => ({ ...current, ...changes }));
  };

  const canSubmit =
    form.race.trim().length > 0 &&
    form.date !== null &&
    form.distance.length > 0 &&
    form.time.trim().length > 0 &&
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

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/member-results');
    }
  };

  // Adds the result as "pending". Later this sends it to the API.
  const handleSubmit = () => {
    if (!canSubmit || form.date === null || proofName === null) return;

    const result: RaceResult = {
      id: `r${Date.now()}`,
      raceName: form.race.trim(),
      distance: form.distance,
      date: toIsoDate(form.date),
      time: form.time.trim(),
      pace: '—',
      position: Number(form.overall) || 0,
      genderPosition: Number(form.gender) || undefined,
      ageCategoryPosition: Number(form.ageCategory) || undefined,
      status: 'pending',
      proofName,
    };

    addResult(result);
    setSubmitted(result);
  };

  // ----- SUCCESS SCREEN -----
  if (submitted) {
    return (
      <View style={styles.root}>
        <StatusBar style="dark" />

        <ScrollView
          contentContainerStyle={[
            styles.successContent,
            { paddingTop: insets.top + spacing.xl },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View
            style={styles.successCircle}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            <LinearGradient
              colors={[colors.primary, colors.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.successGradient}
            />
            <Svg width={36} height={36} viewBox="0 0 24 24" fill="none">
              <Polyline
                points="20,6 9,17 4,12"
                stroke={colors.white}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>

          <Text accessibilityRole="header" style={styles.successTitle}>
            Result Submitted!
          </Text>
          <Text style={styles.successBody}>
            Your result is now{' '}
            <Text style={styles.successBold}>Pending Verification</Text>. An
            admin will review your proof and verify your result shortly.
          </Text>

          <View style={styles.summary}>
            <Text style={styles.summaryRace}>{submitted.raceName}</Text>
            <Text style={styles.summaryMeta}>
              {submitted.distance} · {submitted.time}
            </Text>
            <Text style={[styles.summaryMeta, styles.summaryProof]}>
              Proof: {submitted.proofName}
            </Text>
          </View>

          <View style={styles.fullWidth}>
            <Button
              title="View My Results"
              onPress={() => router.navigate('/member-results')}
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

  // ----- FORM -----
  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 0.7, y: 1 }}
          style={[
            styles.header,
            { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) },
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
            Submit Result
          </Text>
          <Text style={styles.subtitle}>
            All results require proof to be verified
          </Text>
        </LinearGradient>

        {/* FIELDS */}
        <View style={styles.form}>
          <Input
            label="Race Name"
            placeholder="e.g. Soweto Marathon 2026"
            value={form.race}
            onChangeText={(text) => update({ race: text })}
            autoCapitalize="words"
          />

          <View style={styles.twoColumns}>
            <View style={styles.column}>
              <DateField
                label="Race Date"
                value={form.date}
                onChange={(date) => update({ date })}
                minimumDate={new Date(2000, 0, 1)}
                startDate={new Date()}
              />
            </View>

            <View style={styles.column}>
              <SelectField
                label="Distance"
                value={form.distance}
                options={raceDistances}
                onChange={(distance) => update({ distance })}
              />
            </View>
          </View>

          <Input
            label="Finish Time (hh:mm:ss)"
            placeholder="e.g. 3:44:18"
            value={form.time}
            onChangeText={(text) => update({ time: text })}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View style={styles.threeColumns}>
            <View style={styles.column}>
              <Input
                label="Overall Pos."
                placeholder="388"
                value={form.overall}
                onChangeText={(text) => update({ overall: text })}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.column}>
              <Input
                label="Gender Pos."
                placeholder="289"
                value={form.gender}
                onChangeText={(text) => update({ gender: text })}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.column}>
              <Input
                label="Age Cat. Pos."
                placeholder="31"
                value={form.ageCategory}
                onChangeText={(text) => update({ ageCategory: text })}
                keyboardType="numeric"
              />
            </View>
          </View>

          <Input
            label="Race Number (Optional)"
            placeholder="e.g. 4721"
            value={form.raceNumber}
            onChangeText={(text) => update({ raceNumber: text })}
            keyboardType="numeric"
          />

          <UploadProofBox
            label="Upload Result Proof"
            required
            fileName={proofName}
            onPress={pickProof}
            error={proofError}
          />

          {/* Notice */}
          <View style={styles.notice}>
            <Feather
              name="info"
              size={16}
              color={colors.primary}
              style={styles.noticeIcon}
            />
            <Text style={styles.noticeText}>
              Results require admin verification before appearing in official
              statistics. You'll be notified when your result is reviewed.
            </Text>
          </View>

          <View style={styles.submitWrapper}>
            <Button
              title="Submit Result"
              onPress={handleSubmit}
              disabled={!canSubmit}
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
    ...typography.tabTitle,
    color: colors.white,
  },

  subtitle: {
    ...typography.secondary,
    color: colors.whiteMuted,
    marginTop: 2,
  },

  // ----- Form -----
  form: {
    padding: spacing.lg,
    gap: spacing.base,
  },

  twoColumns: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  threeColumns: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  column: {
    flex: 1,
  },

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
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    shadowColor: colors.successShadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },

  successGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 40,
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
  },

  successBold: {
    ...typography.secondaryBold,
    color: colors.amber,
  },

  summary: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.base,
    marginTop: spacing.base,
    marginBottom: spacing.xxl,
    borderRadius: radius.lg,
    backgroundColor: colors.amberBackground,
    borderWidth: 1,
    borderColor: colors.amberBorder,
  },

  summaryRace: {
    ...typography.noticeTitle,
    color: colors.amber,
    marginBottom: spacing.xs,
  },

  summaryMeta: {
    ...typography.small,
    color: colors.textMuted,
  },

  summaryProof: {
    marginTop: spacing.xs,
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