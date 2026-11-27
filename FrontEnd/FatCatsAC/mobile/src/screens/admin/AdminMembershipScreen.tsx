import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FilterChips from '../../components/FilterChips';
import StatusBadge from '../../components/StatusBadge';
import ToggleSwitch from '../../components/ToggleSwitch';
import { useAdminMembership } from '../../context/AdminMembershipContext';
import { members, membershipFee, membershipYear } from '../../data/admin';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { formatShortDate, parseDate } from '../../utils/date';

const tabs = ['Applications', 'Members', 'POP Verification', 'Settings'] as const;
type Tab = (typeof tabs)[number];

const statusTone: Record<string, 'warning' | 'success' | 'error' | 'brand'> = {
  pending: 'warning', approved: 'success', rejected: 'error', 'info-required': 'brand',
};
const statusLabel: Record<string, string> = {
  pending: 'Pending', approved: 'Approved', rejected: 'Rejected', 'info-required': 'Info Required',
};

export default function AdminMembershipScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('Applications');
  const { applications, pops, setPopStatus, applicationsOpen, setApplicationsOpen } = useAdminMembership();

  const pendingApps = applications.filter((a) => a.status === 'pending').length;
  const pendingPopsCount = pops.filter((p) => p.status === 'pending').length;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[styles.header, { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) }]}
      >
        <View>
          <Text style={styles.eyebrow}>Admin</Text>
          <Text accessibilityRole="header" style={styles.title}>Membership</Text>
          <Text style={styles.subtitle}>{membershipYear} Management</Text>
        </View>
        <View style={[styles.statusPill, applicationsOpen ? styles.pillOpen : styles.pillClosed]}>
          <View style={[styles.dot, { backgroundColor: applicationsOpen ? colors.statusOpen : colors.statusClosed }]} />
          <Text style={[styles.pillText, { color: applicationsOpen ? colors.statusOpen : colors.statusClosed }]}>
            Apps {applicationsOpen ? 'Open' : 'Closed'}
          </Text>
        </View>
      </LinearGradient>

      <View style={styles.statsStrip}>
        <StatCell label="Active" value="342" color={colors.success} />
        <StatCell label="Pending Apps" value={String(pendingApps)} color={colors.amber} />
        <StatCell label="POPs Pending" value={String(pendingPopsCount)} color={colors.primary} last />
      </View>

      <FilterChips small options={tabs} selected={tab} onSelect={setTab} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {tab === 'Applications' && (
          <View style={styles.list}>
            <Text style={styles.listNote}>{applications.length} applications received</Text>
            {applications.map((app) => (
              <View
                key={app.id}
                style={[styles.appCard, app.status === 'pending' && styles.appCardPending]}
                onTouchEnd={() => router.navigate({ pathname: '/admin-membership-app-detail', params: { id: app.id } })}
              >
                <View style={styles.appTop}>
                  <View style={styles.member}>
                    <LinearGradient colors={[colors.memberAvatarStart, colors.memberAvatarEnd]} style={styles.avatarSm}>
                      <Text style={styles.avatarSmText}>{app.firstName[0]}{app.surname[0]}</Text>
                    </LinearGradient>
                    <View>
                      <Text style={styles.appName}>{app.firstName} {app.surname}</Text>
                      <Text style={styles.appMeta}>{app.region} · {app.email}</Text>
                    </View>
                  </View>
                  <StatusBadge label={statusLabel[app.status]} tone={statusTone[app.status]} />
                </View>
                <View style={styles.appFooter}>
                  <Text style={styles.appMeta}>Applied {formatShortDate(parseDate(app.submittedDate))}</Text>
                  <Text style={styles.reviewLink}>Review →</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {tab === 'Members' && (
          <View style={styles.list}>
            <Text style={styles.listNote}>{members.length} registered members</Text>
            {members.map((m) => (
              <View key={m.id} style={styles.memberRow}>
                <LinearGradient colors={[colors.memberAvatarStart, colors.memberAvatarEnd]} style={styles.avatarSm}>
                  <Text style={styles.avatarSmText}>{m.firstName[0]}{m.surname[0]}</Text>
                </LinearGradient>
                <View style={styles.rowText}>
                  <Text style={styles.appName}>{m.firstName} {m.surname}</Text>
                  <Text style={styles.appMeta}>{m.membershipNumber} · {m.region}</Text>
                </View>
                <StatusBadge label="Active 2026" tone="success" />
              </View>
            ))}
          </View>
        )}

        {tab === 'POP Verification' && (
          <View style={styles.list}>
            <Text style={styles.listNote}>{pendingPopsCount} POPs awaiting verification</Text>
            {pops.map((pop) => (
              <View key={pop.id} style={styles.popCard}>
                <View style={styles.appTop}>
                  <View>
                    <Text style={styles.appName}>{pop.memberName}</Text>
                    <Text style={styles.appMeta}>
                      {pop.year} Membership · Submitted {formatShortDate(parseDate(pop.submittedDate))}
                    </Text>
                  </View>
                  <StatusBadge label={statusLabel[pop.status] ?? pop.status} tone={statusTone[pop.status] ?? 'warning'} />
                </View>
                <View style={styles.popStats}>
                  <StatCell label="Amount" value={pop.amount} color={colors.text} />
                  <StatCell label="Date" value={formatShortDate(parseDate(pop.paymentDate))} color={colors.text} />
                  <StatCell label="Reference" value={pop.reference.split('-').slice(-1)[0]} color={colors.text} last />
                </View>
                <View style={styles.proofRow}>
                  <Feather name="file-text" size={14} color={colors.textMuted} />
                  <Text style={styles.proofText}>Proof: {pop.proof}</Text>
                </View>
                {pop.status === 'pending' && (
                  <View style={styles.actions}>
                    <View
                      style={styles.approveButton}
                      onTouchEnd={() => setPopStatus(pop.id, 'approved')}
                    >
                      <Text style={styles.approveText}>✓ Approve</Text>
                    </View>
                    <View
                      style={styles.rejectButton}
                      onTouchEnd={() => setPopStatus(pop.id, 'rejected')}
                    >
                      <Text style={styles.rejectText}>✕ Reject</Text>
                    </View>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {tab === 'Settings' && (
          <View style={styles.list}>
            <View style={styles.settingsCard}>
              <Text style={styles.settingsTitle}>Application Settings</Text>
              <Text style={styles.appMeta}>{membershipYear} Membership Applications</Text>

              <View style={[styles.toggleBox, applicationsOpen ? styles.toggleOpen : styles.toggleClosed]}>
                <View style={styles.toggleText}>
                  <Text style={[styles.toggleLabel, { color: applicationsOpen ? colors.success : colors.error }]}>
                    Applications {applicationsOpen ? 'OPEN' : 'CLOSED'}
                  </Text>
                  <Text style={styles.appMeta}>
                    {applicationsOpen ? 'New applications are being accepted.' : 'New applications are not being accepted.'}
                  </Text>
                </View>
                <ToggleSwitch value={applicationsOpen} onChange={setApplicationsOpen} />
              </View>
            </View>

            <View style={styles.settingsRow}>
              <Text style={styles.appMeta}>Current year</Text>
              <Text style={styles.settingsValue}>{membershipYear}</Text>
            </View>
            <View style={styles.settingsRow}>
              <Text style={styles.appMeta}>{membershipYear} Annual Fee</Text>
              <Text style={styles.settingsValue}>{membershipFee}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function StatCell({ label, value, color, last }: { label: string; value: string; color: string; last?: boolean }) {
  return (
    <View style={[styles.statCell, !last && styles.statCellBorder]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  eyebrow: { ...typography.eyebrow, color: colors.whiteMuted },
  title: { ...typography.tabTitle, color: colors.white },
  subtitle: { ...typography.secondary, color: colors.whiteMuted, marginTop: 2 },
  statusPill: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: 999, marginTop: spacing.xs },
  pillOpen: { backgroundColor: colors.statusOpenFill, borderWidth: 1, borderColor: colors.statusOpenBorder },
  pillClosed: { backgroundColor: colors.statusClosedFill, borderWidth: 1, borderColor: colors.statusClosedBorder },
  dot: { width: 6, height: 6, borderRadius: 3 },
  pillText: { ...typography.label },
  statsStrip: { flexDirection: 'row', backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border },
  statCell: { flex: 1, alignItems: 'center', paddingVertical: spacing.md },
  statCellBorder: { borderRightWidth: 1, borderRightColor: colors.border },
  statValue: { ...typography.dateDaySmall },
  statLabel: { ...typography.small, color: colors.textMuted },
  content: { padding: spacing.base },
  list: { gap: spacing.md },
  listNote: { ...typography.small, color: colors.textMuted },
  appCard: { padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, gap: spacing.sm },
  appCardPending: { borderWidth: 1.5, borderColor: colors.adminBorder },
  appTop: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  member: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  avatarSm: { width: 36, height: 36, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  avatarSmText: { ...typography.label, color: colors.primary },
  appName: { ...typography.stepTitle, color: colors.text },
  appMeta: { ...typography.small, color: colors.textMuted },
  appFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  reviewLink: { ...typography.label, color: colors.primary },
  memberRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  rowText: { flex: 1 },
  popCard: { padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.adminBorder, gap: spacing.md, ...shadows.card },
  popStats: { flexDirection: 'row' },
  proofRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background },
  proofText: { ...typography.small, color: colors.textBody, flex: 1 },
  actions: { flexDirection: 'row', gap: spacing.sm },
  approveButton: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.success },
  approveText: { ...typography.secondarySemiBold, color: colors.white },
  rejectButton: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.errorBackground, borderWidth: 1, borderColor: colors.adminBorder },
  rejectText: { ...typography.secondarySemiBold, color: colors.error },
  settingsCard: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.white, gap: spacing.md, ...shadows.card },
  settingsTitle: { ...typography.stepTitle, color: colors.text },
  toggleBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, padding: spacing.base, borderRadius: radius.lg, borderWidth: 1 },
  toggleOpen: { backgroundColor: colors.successBackground, borderColor: colors.success },
  toggleClosed: { backgroundColor: colors.errorBackground, borderColor: colors.adminBorder },
  toggleText: { flex: 1 },
  toggleLabel: { ...typography.stepTitle },
  settingsRow: { flexDirection: 'row', justifyContent: 'space-between', padding: spacing.base, borderRadius: radius.md, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  settingsValue: { ...typography.dateDaySmall, color: colors.primary },
});