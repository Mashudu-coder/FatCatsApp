import { StyleSheet, Text, View } from 'react-native';
import type { AppNotification, NotificationType } from '../data/notifications';
import { colors, radius, spacing, typography } from '../theme';

const typeStyles: {
  [key in NotificationType]: { icon: string; background: string; color: string };
} = {
  result: { icon: '✓', background: colors.successBackground, color: colors.success },
  event: { icon: '📅', background: colors.noticeBackground, color: colors.primary },
  achievement: { icon: '🏆', background: colors.amberBackground, color: colors.amber },
  announcement: { icon: '📢', background: colors.purpleBackground, color: colors.text },
  membership: { icon: '🏷️', background: colors.noticeBackground, color: colors.primary },
};

export default function NotificationCard({
  notification,
}: {
  notification: AppNotification;
}) {
  const type = typeStyles[notification.type];

  return (
    <View
      accessible
      accessibilityLabel={
        `${notification.read ? '' : 'Unread. '}${notification.title}. ` +
        `${notification.message}. ${notification.time}`
      }
      style={[styles.card, notification.read ? styles.read : styles.unread]}
    >
      <View style={[styles.iconBox, { backgroundColor: type.background }]}>
        <Text style={[styles.icon, { color: type.color }]}>{type.icon}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{notification.title}</Text>
          {!notification.read && <View style={styles.dot} />}
        </View>

        <Text style={styles.message}>{notification.message}</Text>
        <Text style={styles.time}>{notification.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
  },

  read: {
    borderWidth: 1,
    borderColor: colors.border,
  },

  unread: {
    borderWidth: 1.5,
    borderColor: colors.noticeBorder,
    shadowColor: colors.focusRing,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 18,
    lineHeight: 24,
  },

  body: {
    flex: 1,
    minWidth: 0,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },

  title: {
    ...typography.statusTitle,
    lineHeight: 18,
    color: colors.text,
    flex: 1,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: spacing.xs,
  },

  message: {
    ...typography.noticeBody,
    color: colors.textBody,
    marginTop: spacing.xs,
  },

  time: {
    ...typography.smallMedium,
    color: colors.textMuted,
    marginTop: 6,
  },
});