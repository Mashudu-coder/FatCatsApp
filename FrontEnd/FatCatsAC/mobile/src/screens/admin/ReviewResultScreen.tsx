import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Button from '../../components/Button';
import ScreenHeader from '../../components/ScreenHeader';
import TextArea from '../../components/TextArea';
import { useAdminResults } from '../../context/AdminResultsContext';
import { useResults } from '../../context/ResultsContext';
import { colors, radius, spacing, typography } from '../../theme';

export default function ReviewResultScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { pendingResults, removeResult } = useAdminResults();
  const { verifyByRace } = useResults();

  const result = pendingResults.find((r) => r.id === id) ?? pendingResults[0];
  const [action, setAction] = useState<'approved' | 'rejected' | null>(null);
  const [reason, setReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);

  if (!result) {
    return (
      <View style={styles.successRoot}>
        <Text style={typography.headerTitle as any}>No result to review</Text>
      </View>
    );
  }

  const approve = () => {
    verifyByRace(result.race);
    removeResult(result.id);
    setAction('approved');
  };

  const reject = () => {
    removeResult(result.id);
    setAction('rejected');
  };

  if (action) {
    const approved = action === 'approved';
    return (
      <View style={styles.successRoot}>
        <StatusBar style="dark" />
        <View style={[styles.successIcon, !approved && styles.rejectIcon]}>
          <Feather
            name={approved ? 'check' : 'x'}
            size={32}
            color={approved ? colors.white : colors.error}
          />
        </View>
        <Text style={styles.successTitle}>
          {approved ? 'Result Approved!' : 'Result Rejected'}
        </Text>
        <Text style={styles.successBody}>
          <Text style={styles.successBold}>{result.memberName}</Text>
          {approved
            ? "'s result has been verified and added to their official stats."
            : ' has been notified with your reason and may resubmit.'}
        </Text>
        <View style={styles.successButton}>
          <Button title="Back to Results" onPress={() => router.replace('/admin-results')} />
        </View>
      </View>
    );
  }

  const details = [
    { label: 'Distance', value: result.distance },
    { label: 'Finish Time', value: result.time },
    { label: 'Pace', value: result.pace },
    { label: 'Overall Position', value: `#${result.overallPosition}` },
    { label: 'Gender Position', value: `#${result.genderPosition}` },
    { label: 'Age Cat. Position', value: `#${result.ageCategoryPosition}` },
  ];

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Review Result"
          subtitle={result.memberName}
          onBack={() => router.replace('/admin-results')}
        />

        <View style={styles.body}>
          <View style={styles.card}>
            <View style={styles.memberRow}>
              <LinearGradient colors={[colors.memberAvatarStart, colors.memberAvatarEnd]} style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {result.memberName.split(' ').map((n) => n[0]).join('')}
                </Text>
              </LinearGradient>
              <Text style={styles.memberName}>{result.memberName}</Text>
            </View>

            <Text style={styles.raceName}>{result.race}</Text>
            <View style={styles.detailsGrid}>
              {details.map((d) => (
                <View key={d.label} style={styles.detailCell}>
                  <Text style={styles.detailLabel}>{d.label}</Text>
                  <Text style={styles.detailValue}>{d.value}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.proofCard}>
            <Text style={styles.proofTitle}>Submitted Proof</Text>
            <View style={styles.proofBox}>
              <View style={styles.proofIcon}>
                <Feather name="file-text" size={18} color={colors.primary} />
              </View>
              <Text style={styles.proofName}>{result.proof}</Text>
            </View>
          </View>

          {showRejectForm && (
            <View style={styles.rejectCard}>
              <Text style={styles.rejectTitle}>Rejection Reason</Text>
              <TextArea
                label=""
                placeholder="Explain why this result is being rejected…"
                value={reason}
                onChangeText={setReason}
              />
            </View>
          )}

          <View style={styles.actions}>
            <View style={styles.actionColumn}>
              <Button
                title={showRejectForm ? (reason ? 'Confirm Reject' : 'Add reason first') : '✕ Reject'}
                variant="outline"
                disabled={showRejectForm && !reason}
                onPress={() => (showRejectForm ? reject() : setShowRejectForm(true))}
              />
            </View>
            <View style={styles.actionColumn}>
              <Button title="✓ Approve" onPress={approve} />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  body: { padding: spacing.lg, gap: spacing.base },
  card: { padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white },
  memberRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  avatar: { width: 40, height: 40, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.stepTitle, color: colors.primary },
  memberName: { ...typography.stepTitle, color: colors.text },
  raceName: { ...typography.condensedHeading, color: colors.text, marginBottom: spacing.sm },
  detailsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  detailCell: { width: '47%', paddingHorizontal: spacing.sm, paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background },
  detailLabel: { ...typography.small, color: colors.textMuted },
  detailValue: { ...typography.dateDaySmall, color: colors.text },
  proofCard: { padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  proofTitle: { ...typography.stepTitle, color: colors.text, marginBottom: spacing.sm },
  proofBox: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.checkboxBorder, borderStyle: 'dashed' },
  proofIcon: { width: 36, height: 36, borderRadius: radius.md, backgroundColor: colors.noticeBackground, alignItems: 'center', justifyContent: 'center' },
  proofName: { ...typography.secondaryMedium, color: colors.text, flex: 1 },
  rejectCard: { padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.adminBorder },
  rejectTitle: { ...typography.stepTitle, color: colors.error, marginBottom: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.md },
  actionColumn: { flex: 1 },
  successRoot: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xxl, backgroundColor: colors.background },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl },
  rejectIcon: { backgroundColor: colors.errorBackground, borderWidth: 2, borderColor: colors.adminBorder },
  successTitle: { ...typography.headerTitle, color: colors.text, marginBottom: spacing.sm },
  successBody: { ...typography.secondary, lineHeight: 22, color: colors.textMuted, textAlign: 'center', marginBottom: spacing.xl },
  successBold: { ...typography.secondaryBold, color: colors.text },
  successButton: { alignSelf: 'stretch' },
});