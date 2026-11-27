import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Button from '../../components/Button';
import InfoRow from '../../components/InfoRow';
import ScreenHeader from '../../components/ScreenHeader';
import TextArea from '../../components/TextArea';
import { useAdminMembership } from '../../context/AdminMembershipContext';
import { colors, radius, spacing, typography } from '../../theme';

export default function AdminMembershipAppDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { applications, setAppStatus } = useAdminMembership();

  const app = applications.find((a) => a.id === id) ?? applications[0];
  if (!app) {
    return null;
  }
  const [action, setAction] = useState<'approved' | 'rejected' | null>(null);
  const [showReject, setShowReject] = useState(false);
  const [reason, setReason] = useState('');

  if (action) {
    const approved = action === 'approved';
    return (
      <View style={styles.successRoot}>
        <StatusBar style="dark" />
        <View style={[styles.successIcon, !approved && styles.rejectIcon]}>
          <Feather name={approved ? 'check' : 'x'} size={32} color={approved ? colors.white : colors.error} />
        </View>
        <Text style={styles.successTitle}>
          {approved ? 'Application Approved' : 'Application Rejected'}
        </Text>
        <Text style={styles.successBody}>
          <Text style={styles.successBold}>{app.firstName} {app.surname}</Text>
          {approved
            ? "'s application has been approved. They will be notified to submit payment."
            : ' has been notified with your reason.'}
        </Text>
        <View style={styles.successButton}>
          <Button title="Back to Membership" onPress={() => router.replace('/admin-membership')} />
        </View>
      </View>
    );
  }

  const personal = [
    { label: 'Full Name', value: `${app.firstName} ${app.surname}` },
    { label: 'Date of Birth', value: app.dob },
    { label: 'Gender', value: app.gender },
    { label: 'Email', value: app.email },
    { label: 'Phone', value: app.phone },
  ];
  const club = [
    { label: 'Region', value: app.region },
    { label: 'Experience', value: app.experience },
    { label: 'Previous Club', value: app.previousClub || 'None' },
  ];
  const emergency = [
    { label: 'Address', value: app.address },
    { label: 'Emergency Name', value: app.emergencyName },
    { label: 'Emergency Phone', value: app.emergencyPhone },
  ];

  const approve = () => {
    setAppStatus(app.id, 'approved');
    setAction('approved');
  };
  const reject = () => {
    setAppStatus(app.id, 'rejected');
    setAction('rejected');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Application Review"
          subtitle={`${app.firstName} ${app.surname}`}
          onBack={() => router.replace('/admin-membership')}
        />
        <View style={styles.body}>
          <Section title="Personal Details" rows={personal} />
          <Section title="Club Details" rows={club} />
          <Section title="Emergency Contact" rows={emergency} />

          {showReject && (
            <View style={styles.rejectCard}>
              <Text style={styles.rejectTitle}>Rejection Reason</Text>
              <TextArea label="" placeholder="Explain why this application is being rejected…" value={reason} onChangeText={setReason} />
            </View>
          )}

          <View style={styles.actions}>
            <View style={styles.actionColumn}>
              <Button
                title={showReject ? (reason ? 'Confirm Reject' : 'Add reason first') : '✕ Reject'}
                variant="outline"
                disabled={showReject && !reason}
                onPress={() => (showReject ? reject() : setShowReject(true))}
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

function Section({ title, rows }: { title: string; rows: { label: string; value: string }[] }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {rows.map((row, index) => (
        <InfoRow key={row.label} {...row} divider={index < rows.length - 1} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  body: { padding: spacing.lg, gap: spacing.base },
  section: { borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  sectionHeader: { paddingHorizontal: spacing.base, paddingVertical: spacing.sm, backgroundColor: colors.background, borderBottomWidth: 1, borderBottomColor: colors.border },
  sectionTitle: { ...typography.groupLabel, color: colors.textMuted },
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