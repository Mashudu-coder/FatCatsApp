import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import MegaphoneIcon from './MegaphoneIcon';

type AnnouncementCardProps = {
  title: string;
  body: string;
  postedLabel: string; // e.g. "5 days ago"
};

export default function AnnouncementCard({
  title,
  body,
  postedLabel,
}: AnnouncementCardProps) {
  return (
    <View style={styles.card}>
      <View
        style={styles.iconBox}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <MegaphoneIcon />
      </View>

      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
        <Text style={styles.posted}>{postedLabel}</Text>
      </View>
    </View>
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
    borderWidth: 1,
    borderColor: colors.border,
  },

  iconBox: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.noticeBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    flex: 1,
    gap: 4,
  },

  title: {
    ...typography.stepTitle,
    color: colors.text,
  },

  body: {
    ...typography.bodySmall,
    color: colors.textMuted,
  },

  posted: {
    ...typography.smallMedium,
    color: colors.primary,
  },
});