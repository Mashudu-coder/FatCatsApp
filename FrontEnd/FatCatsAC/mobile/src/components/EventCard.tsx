import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import type { ClubEvent } from '../data/events';
import { formatShortDate, parseDate, shortMonth } from '../utils/date';
import { colors, radius, shadows, spacing, typography } from '../theme';
import StatusBadge from './StatusBadge';

type EventCardProps = {
  event: ClubEvent;
  onPress: () => void;
};

// One line with a small icon, e.g. the date, the place, the number attending
function InfoRow({
  icon,
  text,
}: {
  icon: 'calendar' | 'map-pin' | 'users';
  text: string;
}) {
  return (
    <View style={styles.infoRow}>
      <Feather name={icon} size={12} color={colors.textMuted} />
      <Text style={styles.infoText}>{text}</Text>
    </View>
  );
}

export default function EventCard({ event, onPress }: EventCardProps) {
  const date = parseDate(event.date);
  // Figma only designs the "Going" badge. Maybe / Not Going come with the Events tab.
  const going = event.rsvp === 'going';

  const summary =
    `${event.name}, ${event.category}, ${formatShortDate(date)} at ${event.time}, ` +
    `${event.location}, ${event.attending} attending` +
    (going ? ', you are going' : '');

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={summary}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.left}>
        <View style={styles.badges}>
          <StatusBadge label={event.category} tone="brand" />
          {going && <StatusBadge label="Going ✓" tone="success" medium />}
        </View>

        <Text style={styles.name}>{event.name}</Text>

        <InfoRow
          icon="calendar"
          text={`${formatShortDate(date)} · ${event.time}`}
        />
        <InfoRow icon="map-pin" text={event.location} />
        <InfoRow icon="users" text={`${event.attending} attending`} />
      </View>

      <View style={styles.dateTile}>
        <Text style={styles.day}>{date.getDate()}</Text>
        <Text style={styles.month}>{shortMonth(date)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  pressed: {
    transform: [{ scale: 0.98 }],
  },

  left: {
    flex: 1,
    gap: 6,
  },

  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },

  name: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  infoText: {
    ...typography.small,
    color: colors.textMuted,
    flex: 1,
  },

  dateTile: {
    minWidth: 52,
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.noticeBackground,
  },

  day: {
    ...typography.dateDay,
    color: colors.primary,
    textAlign: 'center',
  },

  month: {
    ...typography.dateMonth,
    color: colors.primary,
    textAlign: 'center',
  },
});