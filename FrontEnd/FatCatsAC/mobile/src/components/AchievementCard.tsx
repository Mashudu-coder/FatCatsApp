import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { Achievement } from '../data/achievements';
import { formatShortDate, parseDate } from '../utils/date';
import { colors, radius, spacing, typography } from '../theme';

type AchievementCardProps = {
  achievement: Achievement;
};

export default function AchievementCard({ achievement }: AchievementCardProps) {
  return (
    <View style={styles.card}>
      <LinearGradient
        colors={[colors.noticeBackground, colors.pinkTintDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconBox}
      >
        <Text
          style={styles.emoji}
          accessibilityElementsHidden
          importantForAccessibility="no"
        >
          {achievement.icon}
        </Text>
      </LinearGradient>

      <View style={styles.text}>
        <Text style={styles.title}>{achievement.title}</Text>
        <Text style={styles.description}>{achievement.description}</Text>

        {achievement.unlockedDate ? (
          <Text style={styles.unlocked}>
            Unlocked {formatShortDate(parseDate(achievement.unlockedDate))}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.cardShadowLight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },

  iconBox: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emoji: {
    fontSize: 24,
    lineHeight: 30,
  },

  text: {
    flex: 1,
    gap: 2,
  },

  title: {
    ...typography.statusTitle,
    color: colors.text,
  },

  description: {
    ...typography.small,
    color: colors.textMuted,
  },

  unlocked: {
    ...typography.smallMedium,
    color: colors.primary,
  },
});