import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Glow from '../../components/Glow';
import MetricTile from '../../components/MetricTile';
import QuickActionTile from '../../components/QuickActionTile';
import { useAuth } from '../../context/AuthContext';
import { useEvents } from '../../context/EventsContext';
import {
  administrators,
  members,
  membershipApplications,
  pendingResults,
} from '../../data/admin';
import { parseDate } from '../../utils/date';
import { colors, radius, shadows, spacing, typography } from '../../theme';

export default function AdminDashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { role, logout } = useAuth();
  const { events } = useEvents();

  const isSuperAdmin = role === 'super-admin';
  const upcomingEvents = events
    .filter((event) => parseDate(event.date) >= new Date())
    .slice(0, 3);
  const recentMembers = members.slice(0, 3);

  const activeAdmins = administrators.filter((a) => a.status === 'active').length;
  const pendingAdmins = administrators.filter((a) => a.status === 'pending').length;

  const signOut = () => {
    logout();
    router.replace('/login');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScrollView showsVerticalScrollIndicator={false}>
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
          <Glow
            id="adminGlow"
            size={192}
            color={colors.white}
            opacity={0.08}
            fadeAt={0.85}
            style={{ top: -58, right: -58 }}
          />

          <View style={styles.topRow}>
            <View style={styles.headerText}>
              <Text style={styles.eyebrow}>
                {isSuperAdmin ? 'Super Admin Portal' : 'Admin Portal'}
              </Text>
              <Text accessibilityRole="header" style={styles.title}>
                {isSuperAdmin ? 'Super Admin Dashboard' : 'Admin Dashboard'}
              </Text>
              <Text style={styles.subtitle}>Fat Cats Athletic Club</Text>
            </View>

            <Pressable
              onPress={signOut}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Sign Out"
              style={styles.signOut}
            >
              <Feather name="log-out" size={18} color={colors.white} />
            </Pressable>
          </View>

          <View style={styles.metrics}>
            <MetricTile icon="👥" value={String(members.length)} label="Members" />
            <MetricTile icon="📅" value={String(upcomingEvents.length)} label="Events" />
            <MetricTile
              icon="⏳"
              value={String(pendingResults.length)}
              label="Results"
              alertCount={pendingResults.length}
            />
            <MetricTile
              icon="🏷️"
              value={String(membershipApplications.filter((a) => a.status === 'pending').length)}
              label="Apps"
              alertCount={membershipApplications.filter((a) => a.status === 'pending').length}
            />
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Pending results alert */}
          {pendingResults.length > 0 && (
            <Pressable
              onPress={() => router.navigate('/admin-results')}
              accessibilityRole="button"
              accessibilityLabel={`${pendingResults.length} results awaiting verification. Tap to review.`}
              style={({ pressed }) => [styles.alertCard, pressed && styles.pressed]}
            >
              <View style={styles.alertIcon}>
                <Feather name="clock" size={20} color={colors.primary} />
              </View>
              <View style={styles.alertText}>
                <Text style={styles.alertTitle}>
                  {pendingResults.length} Results Awaiting Verification
                </Text>
                <Text style={styles.alertSubtitle}>Tap to review submitted results</Text>
              </View>
              <Feather name="chevron-right" size={16} color={colors.textMuted} />
            </Pressable>
          )}

          {/* Administrator Management — Super Admin only */}
          {isSuperAdmin && (
            <View style={styles.adminMgmtCard}>
              <Pressable
                onPress={() => router.navigate('/admin-management')}
                accessibilityRole="button"
                accessibilityLabel={`Administrator Management. ${activeAdmins} active${pendingAdmins > 0 ? `, ${pendingAdmins} pending` : ''}`}
                style={({ pressed }) => [styles.adminMgmtTop, pressed && styles.pressed]}
              >
                <View style={styles.adminMgmtHeader}>
                  <View style={styles.adminMgmtTitleRow}>
                    <Text style={styles.adminMgmtEmoji}>🔐</Text>
                    <Text style={styles.adminMgmtTitle}>Administrator Management</Text>
                  </View>
                  <Feather name="chevron-right" size={16} color={colors.textMuted} />
                </View>
                <Text style={styles.adminMgmtSubtitle}>
                  Manage Fat Cats administrators and access
                </Text>

                <View style={styles.adminMgmtPills}>
                  <View style={[styles.pill, { backgroundColor: colors.successBackground }]}>
                    <View style={[styles.pillDot, { backgroundColor: colors.success }]} />
                    <Text style={[styles.pillText, { color: colors.success }]}>
                      {activeAdmins} Active
                    </Text>
                  </View>

                  {pendingAdmins > 0 && (
                    <View style={[styles.pill, { backgroundColor: colors.amberBackground }]}>
                      <View style={[styles.pillDot, { backgroundColor: colors.amber }]} />
                      <Text style={[styles.pillText, { color: colors.amber }]}>
                        {pendingAdmins} Pending
                      </Text>
                    </View>
                  )}
                </View>
              </Pressable>

              <View style={styles.adminMgmtFooter}>
                <Pressable
                  onPress={() => router.navigate('/admin-invite')}
                  accessibilityRole="button"
                  accessibilityLabel="Invite Admin"
                  style={({ pressed }) => [styles.inviteButton, pressed && styles.pressed]}
                >
                  <Feather name="plus" size={14} color={colors.white} />
                  <Text style={styles.inviteButtonText}>Invite Admin</Text>
                </Pressable>
              </View>
            </View>
          )}

          {/* Quick actions */}
          <View>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsGrid}>
              <QuickActionTile
                emoji="＋"
                label="Create Event"
                primary
                onPress={() => router.navigate('/admin-create-event')}
              />
              <QuickActionTile
                emoji="🏷️"
                label="Membership"
                onPress={() => router.navigate('/admin-membership')}
              />
              <QuickActionTile
                emoji="✓"
                label="Review Results"
                onPress={() => router.navigate('/admin-results')}
              />
              <QuickActionTile
                emoji="👥"
                label="Members"
                onPress={() => router.navigate('/admin-members')}
              />
              <QuickActionTile
                emoji="📢"
                label="Announcements"
                onPress={() => router.navigate('/admin-announcements')}
              />
            </View>
          </View>

          {/* Upcoming events */}
          <View>
            <View style={styles.rowHeader}>
              <Text style={styles.sectionTitle}>Upcoming Events</Text>
              <Pressable onPress={() => router.navigate('/admin-events')} hitSlop={8}>
                <Text style={styles.rowAction}>Manage</Text>
              </Pressable>
            </View>

            <View style={styles.list}>
              {upcomingEvents.map((event) => (
                <View key={event.id} style={styles.listRow}>
                  <View style={styles.dateBox}>
                    <Text style={styles.dateBoxText}>{parseDate(event.date).getDate()}</Text>
                  </View>
                  <View style={styles.listRowText}>
                    <Text numberOfLines={1} style={styles.listRowTitle}>
                      {event.name}
                    </Text>
                    <Text style={styles.listRowSubtitle}>
                      {event.attending} attending · {event.region}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Members */}
          <View>
            <View style={styles.rowHeader}>
              <Text style={styles.sectionTitle}>Members</Text>
              <Pressable onPress={() => router.navigate('/admin-members')} hitSlop={8}>
                <Text style={styles.rowAction}>View All</Text>
              </Pressable>
            </View>

            <View style={styles.list}>
              {recentMembers.map((member) => (
                <View key={member.id} style={styles.listRow}>
                  <LinearGradient
                    colors={[colors.memberAvatarStart, colors.memberAvatarEnd]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatar}
                  >
                    <Text style={styles.avatarText}>
                      {member.firstName[0]}
                      {member.surname[0]}
                    </Text>
                  </LinearGradient>

                  <View style={styles.listRowText}>
                    <Text style={styles.listRowTitle}>
                      {member.firstName} {member.surname}
                    </Text>
                    <Text style={styles.listRowSubtitle}>
                      {member.region} · {member.membershipNumber}
                    </Text>
                  </View>

                  <View style={[styles.pill, { backgroundColor: colors.successBackground }]}>
                    <Text style={[styles.pillText, { color: colors.success }]}>Active</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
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
    overflow: 'hidden',
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  headerText: {
    flex: 1,
  },

  eyebrow: {
    ...typography.eyebrow,
    color: colors.whiteMuted,
    marginBottom: spacing.xs,
  },

  title: {
    ...typography.headerTitle,
    color: colors.white,
  },

  subtitle: {
    ...typography.secondary,
    color: colors.whiteMuted,
  },

  signOut: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.statTileFill,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },

  metrics: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },

  // ----- Body -----
  body: {
    padding: spacing.base,
    gap: spacing.base,
  },

  pressed: {
    transform: [{ scale: 0.98 }],
  },

  // Pending results alert
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.adminBorder,
    ...shadows.card,
  },

  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.noticeBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },

  alertText: {
    flex: 1,
  },

  alertTitle: {
    ...typography.statusTitle,
    color: colors.text,
  },

  alertSubtitle: {
    ...typography.small,
    color: colors.textMuted,
  },

  // Admin Management card
  adminMgmtCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.primary,
    overflow: 'hidden',
    shadowColor: colors.primaryShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },

  adminMgmtTop: {
    padding: spacing.base,
  },

  adminMgmtHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  adminMgmtTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  adminMgmtEmoji: {
    fontSize: 16,
  },

  adminMgmtTitle: {
    ...typography.statusTitle,
    color: colors.text,
  },

  adminMgmtSubtitle: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: 2,
  },

  adminMgmtPills: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },

  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999,
  },

  pillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  pillText: {
    ...typography.label,
  },

  adminMgmtFooter: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
  },

  inviteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    shadowColor: colors.primaryShadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },

  inviteButtonText: {
    ...typography.button,
    color: colors.white,
  },

  // Sections
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.text,
    marginBottom: spacing.sm,
  },

  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },

  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },

  rowAction: {
    ...typography.label,
    color: colors.primary,
  },

  list: {
    gap: spacing.sm,
  },

  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  dateBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.noticeBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dateBoxText: {
    ...typography.condensedHeading,
    color: colors.primary,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    ...typography.rowTime,
    color: colors.primary,
  },

  listRowText: {
    flex: 1,
    minWidth: 0,
  },

  listRowTitle: {
    ...typography.stepTitle,
    color: colors.text,
  },

  listRowSubtitle: {
    ...typography.small,
    color: colors.textMuted,
  },
});