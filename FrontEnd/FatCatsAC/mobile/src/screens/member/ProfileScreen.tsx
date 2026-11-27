import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DigitalMembershipCard from '../../components/DigitalMembershipCard';
import Glow from '../../components/Glow';
import SectionHeader from '../../components/SectionHeader';
import StatTile from '../../components/StatTile';
import { useAuth } from '../../context/AuthContext';
import { useResults } from '../../context/ResultsContext';
import { achievements } from '../../data/achievements';
import { currentMember } from '../../data/member';
import { personalBests } from '../../data/results';
import { colors, radius, spacing, typography } from '../../theme';
import { parseDate, shortMonth } from '../../utils/date';

const menuItems = [
  { label: 'Membership', icon: '🏷️', route: '/member-membership' },
  { label: 'Notifications', icon: '🔔', route: '/member-notifications' },
  { label: 'Achievements', icon: '🏆', route: '/member-achievements' },
] as const;

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();
  const { results } = useResults();

  const member = currentMember;
  const since = parseDate(member.memberSince);
  const fullName = `${member.firstName} ${member.surname}`;
  const initials = `${member.firstName[0]}${member.surname[0]}`;

  const verifiedCount = results.filter((r) => r.status === 'verified').length;
  const unlocked = achievements.filter((a) => a.unlockedDate !== null);
  const halfMarathonPb = personalBests.find((pb) => pb.distance === '21.1K');

  const signOut = () => {
    logout();
    router.replace('/login');
  };

  const pbRows = [personalBests.slice(0, 2), personalBests.slice(2, 4)];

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
            id="profileGlow"
            size={192}
            color={colors.white}
            opacity={0.08}
            fadeAt={0.85}
            style={{ top: -58, right: -58 }}
          />

          <Pressable
            onPress={signOut}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Sign Out"
            style={styles.signOut}
          >
            <Feather name="log-out" size={16} color={colors.whiteMuted} />
            <Text style={styles.signOutText}>Sign Out</Text>
          </Pressable>

          <View style={styles.identity}>
            <View style={styles.avatar}>
              <Text style={styles.initials}>{initials}</Text>
            </View>

            <View style={styles.identityText}>
              <Text accessibilityRole="header" style={styles.name}>
                {fullName}
              </Text>
              <Text style={styles.regionLine}>
                Fat Cats AC · {member.region}
              </Text>
              <Text style={styles.sinceLine}>
                Member since {since.getFullYear()}
              </Text>
            </View>
          </View>

          <View style={styles.stats}>
            <StatTile value={String(verifiedCount)} label="Races" />
            <StatTile value={String(unlocked.length)} label="Achievements" />
            <StatTile value={halfMarathonPb?.time ?? '—'} label="21K PB" />
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <DigitalMembershipCard
            name={fullName}
            membershipNumber={member.membershipNumber}
            region={member.region}
            memberSince={`${shortMonth(since)} ${since.getFullYear()}`}
            status="Active"
          />

          {/* Personal bests */}
          <View>
            <SectionHeader
              title="Personal Bests"
              actionLabel="View All"
              onActionPress={() => router.navigate('/member-results')}
            />
            <View style={styles.pbGrid}>
              {pbRows.map((row, index) => (
                <View key={index} style={styles.pbRow}>
                  {row.map((pb) => (
                    <View
                      key={pb.distance}
                      accessible
                      accessibilityLabel={
                        `${pb.distance} personal best ${pb.time}` +
                        (pb.isNew ? ', new personal best' : '')
                      }
                      style={styles.pbCard}
                    >
                      <Text style={styles.pbDistance}>{pb.distance}</Text>
                      <Text
                        style={[
                          styles.pbTime,
                          { color: pb.isNew ? colors.primary : colors.text },
                        ]}
                      >
                        {pb.time}
                      </Text>
                      {pb.isNew ? (
                        <View style={styles.pbBadge}>
                          <Text style={styles.pbBadgeText}>NEW PB</Text>
                        </View>
                      ) : null}
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </View>

          {/* Achievements preview */}
          <View>
            <SectionHeader
              title="Achievements"
              actionLabel="View All"
              onActionPress={() => router.navigate('/member-achievements')}
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.achievementRow}
            >
              {unlocked.map((a) => (
                <View
                  key={a.id}
                  accessible
                  accessibilityLabel={a.title}
                  style={styles.achievementCard}
                >
                  <LinearGradient
                    colors={[colors.noticeBackground, colors.pinkTintDark]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.achievementIcon}
                  >
                    <Text style={styles.achievementEmoji}>{a.icon}</Text>
                  </LinearGradient>
                  <Text style={styles.achievementTitle}>{a.title}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Menu */}
          <View style={styles.menu}>
            {menuItems.map((item, index) => (
              <Pressable
                key={item.label}
                onPress={() => router.navigate(item.route)}
                accessibilityRole="button"
                accessibilityLabel={item.label}
                style={({ pressed }) => [
                  styles.menuRow,
                  index < menuItems.length - 1 && styles.menuDivider,
                  pressed && styles.menuPressed,
                ]}
              >
                <View style={styles.menuLeft}>
                  <Text
                    style={styles.menuIcon}
                    accessibilityElementsHidden
                    importantForAccessibility="no"
                  >
                    {item.icon}
                  </Text>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                </View>
                <Feather name="chevron-right" size={16} color={colors.textMuted} />
              </Pressable>
            ))}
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
    paddingBottom: spacing.xxl,
    overflow: 'hidden',
  },

  signOut: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.base,
  },

  signOutText: {
    ...typography.secondary,
    color: colors.whiteMuted,
  },

  identity: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.base,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: radius.lg,
    backgroundColor: colors.glassIcon,
    borderWidth: 2,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  initials: {
    ...typography.avatarInitials,
    color: colors.white,
  },

  identityText: {
    flex: 1,
  },

  name: {
    ...typography.eventBannerTitle,
    color: colors.white,
  },

  regionLine: {
    ...typography.secondary,
    color: colors.whiteStrong,
  },

  sinceLine: {
    ...typography.small,
    color: colors.whiteFaint,
  },

  stats: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },

  // ----- Body -----
  body: {
    padding: spacing.base,
    gap: spacing.base,
  },

  pbGrid: {
    gap: spacing.sm,
  },

  pbRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  pbCard: {
    flex: 1,
    alignItems: 'flex-start',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  pbDistance: {
    ...typography.label,
    color: colors.textMuted,
  },

  pbTime: {
    ...typography.statValue,
  },

  pbBadge: {
    marginTop: 2,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },

  pbBadgeText: {
    ...typography.pbBadge,
    color: colors.white,
  },

  achievementRow: {
    gap: spacing.sm,
    paddingBottom: spacing.xs,
  },

  achievementCard: {
    minWidth: 72,
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  achievementEmoji: {
    fontSize: 20,
    lineHeight: 26,
  },

  achievementTitle: {
    ...typography.smallMedium,
    color: colors.text,
    textAlign: 'center',
  },

  // ----- Menu -----
  menu: {
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },

  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.base,
    paddingVertical: 14,
  },

  menuDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },

  menuPressed: {
    backgroundColor: colors.background,
  },

  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },

  menuIcon: {
    fontSize: 18,
    lineHeight: 24,
  },

  menuLabel: {
    ...typography.secondaryMedium,
    color: colors.text,
  },
});