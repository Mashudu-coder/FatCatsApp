import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import RsvpSelector from '../../components/RsvpSelector';
import { useEvents } from '../../context/EventsContext';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { formatLongDate, parseDate } from '../../utils/date';

const GLOW_SIZE = 256;

// One item in the date / time / location / region card
function InfoCell({
  emoji,
  label,
  value,
}: {
  emoji: string;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoCell} accessible accessibilityLabel={`${label}: ${value}`}>
      <Text style={styles.infoEmoji}>{emoji}</Text>
      <View style={styles.infoText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function EventDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { events, setRsvp } = useEvents();

  // Like the prototype: if no event id is given, show the first event
  const event = events.find((item) => item.id === id) ?? events[0];

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/member-events');
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* BANNER */}
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={styles.banner}
      >
        <View style={styles.glow} pointerEvents="none">
          <Svg width={GLOW_SIZE} height={GLOW_SIZE}>
            <Defs>
              <RadialGradient id="eventGlow" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={colors.white} stopOpacity={0.06} />
                <Stop offset="0.85" stopColor={colors.white} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle
              cx={GLOW_SIZE / 2}
              cy={GLOW_SIZE / 2}
              r={GLOW_SIZE / 2}
              fill="url(#eventGlow)"
            />
          </Svg>
        </View>

        <Pressable
          onPress={goBack}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={[
            styles.backButton,
            { top: Math.max(spacing.xxxl, insets.top + spacing.sm) },
          ]}
        >
          <Feather name="arrow-left" size={20} color={colors.white} />
        </Pressable>

        <View style={styles.bannerText}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{event.category}</Text>
          </View>
          <Text accessibilityRole="header" style={styles.bannerTitle}>
            {event.name}
          </Text>
        </View>
      </LinearGradient>

      {/* CONTENT */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Key info */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <InfoCell
              emoji="📅"
              label="Date"
              value={formatLongDate(parseDate(event.date))}
            />
            <InfoCell emoji="🕐" label="Time" value={event.time} />
          </View>
          <View style={styles.infoRow}>
            <InfoCell emoji="📍" label="Location" value={event.location} />
            <InfoCell emoji="🌍" label="Region" value={event.region} />
          </View>
        </View>

        {/* About */}
        <View>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            About this event
          </Text>
          <Text style={styles.description}>{event.description}</Text>
        </View>

        {/* Instructions (only when the event has them) */}
        {event.instructions ? (
          <View style={styles.instructions}>
            <Text style={styles.instructionsTitle}>📋 Instructions</Text>
            <Text style={styles.instructionsText}>{event.instructions}</Text>
          </View>
        ) : null}

        {/* Attendance */}
        <View
          accessible
          accessibilityLabel={`${event.attending} members attending, Fat Cats AC confirmed`}
          style={styles.attendance}
        >
          <View style={styles.attendanceIcon}>
            <Feather name="users" size={20} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.attendanceTitle}>
              {event.attending} members attending
            </Text>
            <Text style={styles.attendanceSubtitle}>Fat Cats AC confirmed</Text>
          </View>
        </View>

        {/* RSVP */}
        <View>
          <Text accessibilityRole="header" style={styles.rsvpTitle}>
            Your RSVP
          </Text>
          <RsvpSelector
            value={event.rsvp}
            onChange={(rsvp) => setRsvp(event.id, rsvp)}
          />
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

  // ----- Banner -----
  banner: {
    height: 200,
    overflow: 'hidden',
  },

  glow: {
    position: 'absolute',
    bottom: -GLOW_SIZE * 0.3,
    right: -GLOW_SIZE * 0.3,
  },

  backButton: {
    position: 'absolute',
    left: spacing.base,
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.glassIcon,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bannerText: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.xl,
    alignItems: 'flex-start',
  },

  categoryPill: {
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    backgroundColor: colors.glassIcon,
  },

  categoryText: {
    ...typography.label,
    color: colors.white,
  },

  bannerTitle: {
    ...typography.eventBannerTitle,
    color: colors.white,
    marginTop: spacing.sm,
  },

  // ----- Content -----
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },

  infoCard: {
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },

  infoCell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },

  infoEmoji: {
    fontSize: 16,
    lineHeight: 22,
  },

  infoText: {
    flex: 1,
  },

  infoLabel: {
    ...typography.small,
    color: colors.textMuted,
  },

  infoValue: {
    ...typography.stepTitle,
    color: colors.text,
  },

  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.text,
    marginBottom: spacing.sm,
  },

  description: {
    ...typography.tagline,
    color: colors.textBody,
  },

  instructions: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.noticeBackground,
    borderWidth: 1,
    borderColor: colors.noticeBorder,
  },

  instructionsTitle: {
    ...typography.statusTitle,
    color: colors.primary,
    marginBottom: spacing.sm,
  },

  instructionsText: {
    ...typography.tagline,
    color: colors.primaryDarkest,
  },

  attendance: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  attendanceIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.noticeBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },

  attendanceTitle: {
    ...typography.condensedHeading,
    color: colors.text,
  },

  attendanceSubtitle: {
    ...typography.small,
    color: colors.textMuted,
  },

  rsvpTitle: {
    ...typography.sectionTitle,
    color: colors.text,
    marginBottom: spacing.md,
  },
});