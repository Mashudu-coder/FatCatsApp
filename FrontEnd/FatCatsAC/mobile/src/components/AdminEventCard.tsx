import { StyleSheet, Text, View } from 'react-native';
import type { ClubEvent } from '../data/events';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { parseDate, shortMonth } from '../utils/date';
import StatusBadge from './StatusBadge';

// The three footer actions are shown as in Figma, but are not wired yet —
// the prototype itself doesn't connect them to anything either.
const footerActions = ['Edit', 'RSVP List', 'Cancel'];

export default function AdminEventCard({ event }: { event: ClubEvent }) {
  const date = parseDate(event.date);

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.left}>
          <View style={styles.dateBox}>
            <Text style={styles.day}>{date.getDate()}</Text>
            <Text style={styles.month}>{shortMonth(date)}</Text>
          </View>

          <View style={styles.info}>
            <StatusBadge label={event.category} tone="brand" />
            <Text style={styles.name}>{event.name}</Text>
            <Text style={styles.location}>{event.location}</Text>
          </View>
        </View>

        <View style={styles.right}>
          <StatusBadge label="Published" tone="success" />
          <Text style={styles.going}>{event.attending} going</Text>
        </View>
      </View>

      <View style={styles.footer}>
        {footerActions.map((action, index) => (
          <View
            key={action}
            style={[
              styles.footerButton,
              index < footerActions.length - 1 && styles.footerDivider,
            ]}
          >
            <Text
              style={[
                styles.footerText,
                { color: action === 'Cancel' ? colors.error : colors.primary },
              ]}
            >
              {action}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    overflow: 'hidden',
    ...shadows.card,
  },

  top: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    padding: spacing.base,
  },

  left: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.md,
  },

  dateBox: {
    width: 48,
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

  info: {
    flex: 1,
    gap: 2,
  },

  name: {
    ...typography.statusTitle,
    color: colors.text,
    marginTop: spacing.xs,
  },

  location: {
    ...typography.small,
    color: colors.textMuted,
  },

  right: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },

  going: {
    ...typography.small,
    color: colors.textMuted,
  },

  footer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },

  footerButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },

  footerDivider: {
    borderRightWidth: 1,
    borderRightColor: colors.divider,
  },

  footerText: {
    ...typography.label,
  },
});