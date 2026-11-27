import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import ActionTile from '../../components/ActionTile';
import AchievementCard from '../../components/AchievementCard';
import AnnouncementCard from '../../components/AnnouncementCard';
import EventCard from '../../components/EventCard';
import MembershipCard from '../../components/MembershipCard';
import NotificationButton from '../../components/NotificationButton';
import ResultCard from '../../components/ResultCard';
import SectionHeader from '../../components/SectionHeader';
import StatTile from '../../components/StatTile';
import { getLatestUnlockedAchievement } from '../../data/achievements';
import { getNextGoingEvent } from '../../data/events';
import { useEvents } from '../../context/EventsContext';
import {
  clubAnnouncement,
  currentMember,
  memberMembership,
  memberStats,
  unreadNotificationCount,
} from '../../data/member';
import { getRecentVerifiedResult } from '../../data/results';
import { colors, spacing, typography } from '../../theme';
import { getGreeting } from '../../utils/date';

const GLOW_SIZE = 192;

export default function MemberHomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Each section is skipped when there is nothing to show (as in Figma)
    const { events } = useEvents();

  // Each section is skipped when there is nothing to show (as in Figma)
  const nextEvent = getNextGoingEvent(events);
  const recentResult = getRecentVerifiedResult();
  const latestAchievement = getLatestUnlockedAchievement();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* HEADER (fixed) */}
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        locations={[0, 0.8]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[
          styles.header,
          { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) },
        ]}
      >
        {/* Soft glow in the top-right corner (decorative) */}
        <View style={styles.glow} pointerEvents="none">
          <Svg width={GLOW_SIZE} height={GLOW_SIZE}>
            <Defs>
              <RadialGradient id="homeGlow" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={colors.white} stopOpacity={0.08} />
                <Stop offset="0.7" stopColor={colors.white} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle
              cx={GLOW_SIZE / 2}
              cy={GLOW_SIZE / 2}
              r={GLOW_SIZE / 2}
              fill="url(#homeGlow)"
            />
          </Svg>
        </View>

        <View style={styles.topRow}>
          <View style={styles.greetingGroup}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.name}>{currentMember.firstName} 👋</Text>
            <Text style={styles.subtitle}>
              Fat Cats AC · {currentMember.region}
            </Text>
          </View>

          <NotificationButton
            unreadCount={unreadNotificationCount}
            onPress={() => router.navigate('/member-notifications')}
          />
        </View>

        <View style={styles.statsStrip}>
          <StatTile value={String(memberStats.races)} label="Races" />
          <StatTile value={String(memberStats.verified)} label="Verified" />
          <StatTile value={memberStats.tenKPersonalBest} label="10K PB" />
        </View>
      </LinearGradient>

      {/* CONTENT (scrolls) */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {nextEvent && (
          <View>
            <SectionHeader
              title="Next Event"
              actionLabel="See All"
              onActionPress={() => router.navigate('/member-events')}
            />
            <EventCard
              event={nextEvent}
              onPress={() => router.navigate('/member-event-detail')}
            />
          </View>
        )}

        <View>
          <SectionHeader title="Club Announcement" />
          <AnnouncementCard
            title={clubAnnouncement.title}
            body={clubAnnouncement.body}
            postedLabel={clubAnnouncement.postedLabel}
          />
        </View>

        {recentResult && (
          <View>
            <SectionHeader
              title="Recent Result"
              actionLabel="View All"
              onActionPress={() => router.navigate('/member-results')}
            />
            <ResultCard result={recentResult} />
          </View>
        )}

        {latestAchievement && (
          <View>
            <SectionHeader
              title="Latest Achievement"
              actionLabel="View All"
              onActionPress={() => router.navigate('/member-achievements')}
            />
            <AchievementCard achievement={latestAchievement} />
          </View>
        )}

        <View>
          <SectionHeader
            title="Membership"
            actionLabel="Manage"
            onActionPress={() => router.navigate('/member-membership')}
          />
          <MembershipCard
            year={memberMembership.year}
            validUntil={memberMembership.validUntil}
            renewalYear={memberMembership.renewalYear}
            renewalAvailable={memberMembership.renewalAvailable}
            onPress={() => router.navigate('/member-membership')}
          />
        </View>

        <View>
          <SectionHeader title="Quick Actions" />
          <View style={styles.actionsRow}>
            <ActionTile
              emoji="📅"
              label="Events"
              onPress={() =>
                router.navigate({
                  pathname: '/member-event-detail',
                  params: { id: nextEvent.id },
                })
              }
            />
            <ActionTile
              emoji="📤"
              label="Submit Result"
              onPress={() => router.navigate('/member-submit-result')}
            />
            <ActionTile
              emoji="🏅"
              label="My Results"
              onPress={() => router.navigate('/member-results')}
            />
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

  glow: {
    position: 'absolute',
    top: -GLOW_SIZE * 0.3,
    right: -GLOW_SIZE * 0.3,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  greetingGroup: {
    flex: 1,
  },

  greeting: {
    ...typography.secondary,
    color: colors.whiteMuted,
  },

  name: {
    ...typography.memberName,
    color: colors.white,
  },

  subtitle: {
    ...typography.small,
    color: colors.whiteFaint,
  },

  statsStrip: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },

  // ----- Content -----
  scroll: {
    flex: 1,
  },

  content: {
    padding: spacing.base,
    paddingBottom: spacing.xxl,
    gap: spacing.base,
  },

  actionsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});