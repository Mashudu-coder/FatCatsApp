import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import type { ClubEvent } from '../data/events';
import { formatShortDate, parseDate, shortMonth } from '../utils/date';
import { colors, radius, shadows, spacing, typography } from '../theme';
import RsvpBadge from './RsvpBadge';
import StatusBadge from './StatusBadge';

type EventListCardProps = {
  event: ClubEvent;
  onPress: () => void;
};

const RSVP_TEXT = {
  going: 'you are going',
  maybe: 'you might go',
  'not-going': 'you are not going',
};

export default function EventListCard({ event, onPress }: EventListCardProps) {
  const date = parseDate(event.date);

  const summary =
    `${event.name}, ${event.category}, ${formatShortDate(date)} at ${event.time}, ` +
    `${event.location}, ${event.attending} attending, ${event.region}` +
    (event.rsvp ? `, ${RSVP_TEXT[event.rsvp]}` : '');

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={summary}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {/* Date block */}
      <View style={styles.dateBlock}>
        <Text style={styles.day}>{date.getDate()}</Text>
        <Text style={styles.month}>{shortMonth(date)}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.topRow}>
          <View style={styles.titleColumn}>
            <StatusBadge label={event.category} tone="brand" />
            <Text style={styles.name}>{event.name}</Text>
            <Text numberOfLines={1} style={styles.timePlace}>
              {event.time} · {event.location}
            </Text>
          </View>

          {event.rsvp ? <RsvpBadge status={event.rsvp} /> : null}
        </View>

        <View style={styles.metaRow}>
          <View style={styles.meta}>
            <Feather name="users" size={11} color={colors.textMuted} />
            <Text style={styles.metaText}>{event.attending} attending</Text>
          </View>
          <View style={styles.meta}>
            <Feather name="map-pin" size={11} color={colors.textMuted} />
            <Text style={styles.metaText}>{event.region}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  pressed: {
    transform: [{ scale: 0.98 }],
  },

  dateBlock: {
    width: 48,
    alignSelf: 'flex-start',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.noticeBackground,
  },

  day: {
    ...typography.dateDaySmall,
    color: colors.primary,
  },

  month: {
    ...typography.dateMonth,
    color: colors.primary,
  },

  body: {
    flex: 1,
    minWidth: 0,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },

  titleColumn: {
    flex: 1,
    minWidth: 0,
  },

  name: {
    ...typography.statusTitle,
    lineHeight: 18,
    color: colors.text,
    marginTop: spacing.xs,
  },

  timePlace: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: 2,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },

  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },

  metaText: {
    ...typography.small,
    color: colors.textMuted,
  },
});