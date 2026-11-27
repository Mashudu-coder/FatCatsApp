import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ConfirmSheet from '../../components/ConfirmSheet';
import ScreenHeader from '../../components/ScreenHeader';
import StatusBadge from '../../components/StatusBadge';
import { useAdministrators } from '../../context/AdministratorsContext';
import { useAuth } from '../../context/AuthContext';
import { colors, radius, spacing, typography } from '../../theme';

export default function AdminManagementScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { role } = useAuth();
  const { administrators, setAdminStatus, removeAdmin } = useAdministrators();
  const isSuperAdmin = role === 'super-admin';

  const [confirm, setConfirm] = useState<{ id: string; action: 'deactivate' | 'reactivate' | 'cancel' } | null>(null);

  const active = administrators.filter((a) => a.status === 'active' && a.role !== 'super-admin');
  const pending = administrators.filter((a) => a.status === 'pending');
  const inactive = administrators.filter((a) => a.status === 'inactive');

  const doConfirm = () => {
    if (!confirm) return;
    if (confirm.action === 'cancel') removeAdmin(confirm.id);
    else setAdminStatus(confirm.id, confirm.action === 'deactivate' ? 'inactive' : 'active');
    setConfirm(null);
  };
  const target = administrators.find((a) => a.id === confirm?.id);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[styles.header, { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) }]}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.eyebrow}>Super Admin</Text>
            <Text accessibilityRole="header" style={styles.title}>Admin Management</Text>
            <Text style={styles.subtitle}>{active.length} active · {pending.length} pending</Text>
          </View>
          {isSuperAdmin && (
            <Pressable onPress={() => router.navigate('/admin-invite')} style={styles.inviteButton}>
              <Text style={styles.inviteText}>+ Invite Admin</Text>
            </Pressable>
          )}
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Admin access is by invitation only. Users cannot self-register as administrators.</Text>
        </View>

        <Section title="Active Administrators" count={active.length} dotColor={colors.success}>
          {active.length === 0 ? (
            <Text style={styles.empty}>No active admins yet.</Text>
          ) : (
            active.map((a, i) => (
              <View key={a.id} style={[styles.row, i < active.length - 1 && styles.rowDivider]}>
                <LinearGradient colors={[colors.memberAvatarStart, colors.memberAvatarEnd]} style={styles.avatar}>
                  <Text style={styles.avatarText}>{a.name.split(' ').map((n) => n[0]).join('')}</Text>
                </LinearGradient>
                <View style={styles.rowText}>
                  <Text style={styles.name}>{a.name}</Text>
                  <Text style={styles.email}>{a.email}</Text>
                  <View style={styles.badges}>
                    <StatusBadge label="Admin" tone="brand" />
                    <StatusBadge label="Active" tone="success" />
                  </View>
                </View>
                {isSuperAdmin && (
                  <Pressable onPress={() => setConfirm({ id: a.id, action: 'deactivate' })} style={styles.smallButton}>
                    <Text style={styles.smallButtonText}>Deactivate</Text>
                  </Pressable>
                )}
              </View>
            ))
          )}
        </Section>

        {pending.length > 0 && (
          <Section title="Pending Invitations" count={pending.length} dotColor={colors.amber}>
            {pending.map((a, i) => (
              <View key={a.id} style={[styles.row, i < pending.length - 1 && styles.rowDivider]}>
                <View style={[styles.avatar, { backgroundColor: colors.amberBackground }]}>
                  <Text style={[styles.avatarText, { color: colors.amber }]}>{a.name.split(' ').map((n) => n[0]).join('')}</Text>
                </View>
                <View style={styles.rowText}>
                  <Text style={styles.name}>{a.name}</Text>
                  <Text style={styles.email}>{a.email}</Text>
                  <View style={styles.badges}>
                    <StatusBadge label="Admin" tone="brand" />
                    <StatusBadge label="Invitation Pending" tone="warning" />
                  </View>
                  {isSuperAdmin && (
                    <View style={styles.pendingActions}>
                      <Pressable style={styles.smallButtonNeutral}><Text style={styles.smallButtonNeutralText}>Resend</Text></Pressable>
                      <Pressable onPress={() => setConfirm({ id: a.id, action: 'cancel' })} style={styles.smallButton}>
                        <Text style={styles.smallButtonText}>Cancel</Text>
                      </Pressable>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </Section>
        )}

        {inactive.length > 0 && (
          <Section title="Inactive" count={inactive.length} dotColor={colors.textMuted}>
            {inactive.map((a, i) => (
              <View key={a.id} style={[styles.row, i < inactive.length - 1 && styles.rowDivider]}>
                <View style={[styles.avatar, { backgroundColor: colors.lockedBackground }]}>
                  <Text style={[styles.avatarText, { color: colors.textMuted }]}>{a.name.split(' ').map((n) => n[0]).join('')}</Text>
                </View>
                <View style={styles.rowText}>
                  <Text style={[styles.name, { color: colors.textMuted }]}>{a.name}</Text>
                  <Text style={styles.email}>{a.email}</Text>
                  <StatusBadge label="Inactive" tone="brand" />
                </View>
                {isSuperAdmin && (
                  <Pressable onPress={() => setConfirm({ id: a.id, action: 'reactivate' })} style={styles.reactivateButton}>
                    <Text style={styles.reactivateText}>Reactivate</Text>
                  </Pressable>
                )}
              </View>
            ))}
          </Section>
        )}

        {isSuperAdmin && (
          <Pressable onPress={() => router.navigate('/admin-invite')} style={styles.bigInvite}>
            <Text style={styles.bigInviteText}>+ Invite Admin</Text>
          </Pressable>
        )}
      </ScrollView>

      <ConfirmSheet
        visible={!!confirm}
        title={confirm?.action === 'cancel' ? 'Cancel Invitation?' : confirm?.action === 'deactivate' ? 'Deactivate Admin?' : 'Reactivate Admin?'}
        message={
          confirm?.action === 'cancel'
            ? `Cancel the pending invitation for ${target?.name}? They will not be able to create their admin account.`
            : confirm?.action === 'deactivate'
            ? `${target?.name} will lose access to the admin portal immediately.`
            : `${target?.name} will regain access to the admin portal.`
        }
        confirmLabel={confirm?.action === 'cancel' ? 'Cancel Invitation' : confirm?.action === 'deactivate' ? 'Deactivate' : 'Reactivate'}
        onConfirm={doConfirm}
        onCancel={() => setConfirm(null)}
      />
    </View>
  );
}

function Section({ title, count, dotColor, children }: { title: string; count: number; dotColor: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleRow}>
          <View style={[styles.dot, { backgroundColor: dotColor }]} />
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        <View style={styles.countPill}><Text style={styles.countText}>{count}</Text></View>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  eyebrow: { ...typography.eyebrow, color: colors.whiteMuted },
  title: { ...typography.headerTitle, color: colors.white },
  subtitle: { ...typography.secondary, color: colors.whiteMuted },
  inviteButton: { backgroundColor: colors.white, paddingHorizontal: spacing.base, paddingVertical: spacing.sm, borderRadius: radius.md },
  inviteText: { ...typography.secondarySemiBold, color: colors.primary },
  content: { padding: spacing.base, gap: spacing.base },
  notice: { padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.amberBackground, borderWidth: 1, borderColor: colors.amberBorder },
  noticeText: { ...typography.small, color: colors.textMuted },
  section: { borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.base, borderBottomWidth: 1, borderBottomColor: colors.divider },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: 4 },
  sectionTitle: { ...typography.stepTitle, color: colors.text },
  countPill: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: 999, backgroundColor: colors.successBackground },
  countText: { ...typography.label, color: colors.success },
  empty: { ...typography.secondary, color: colors.textMuted, padding: spacing.base },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.base },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  avatar: { width: 40, height: 40, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.stepTitle, color: colors.primary },
  rowText: { flex: 1, gap: 2 },
  name: { ...typography.stepTitle, color: colors.text },
  email: { ...typography.small, color: colors.textMuted },
  badges: { flexDirection: 'row', gap: spacing.xs, marginTop: 2 },
  smallButton: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.md, backgroundColor: colors.noticeBackground },
  smallButtonText: { ...typography.label, color: colors.primary },
  smallButtonNeutral: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.md, backgroundColor: colors.background },
  smallButtonNeutralText: { ...typography.label, color: colors.text },
  pendingActions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
  reactivateButton: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.md, backgroundColor: colors.successBackground },
  reactivateText: { ...typography.label, color: colors.success },
  bigInvite: { alignItems: 'center', paddingVertical: spacing.base, borderRadius: radius.lg, backgroundColor: colors.primary },
  bigInviteText: { ...typography.button, color: colors.white },
});