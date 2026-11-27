import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { Achievement } from '../data/achievements';
import { formatShortDate, parseDate } from '../utils/date';
import { colors, radius, spacing, typography } from '../theme';

export default function AchievementListCard({
  achievement,
}: {
  achievement: Achievement;
}) {
  const unlocked = achievement.unlockedDate !== null;
  const dateText = unlocked
    ? formatShortDate(parseDate(achievement.unlockedDate as string))
    : '';

  const iconContent = (
    <Text
      style={[styles.emoji, !unlocked && styles.emojiLocked]}
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      {achievement.icon}
    </Text>
  );

  return (
    <View
      accessible
      accessibilityLabel={
        `${achievement.title}, ${achievement.description}, ` +
        (unlocked ? `unlocked ${dateText}` : 'locked')
      }
      style={[
        styles.card,
        unlocked ? styles.cardUnlocked : styles.cardLocked,
      ]}
    >
      {unlocked ? (
        <LinearGradient
          colors={[colors.noticeBackground, colors.pinkTintDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBox}
        >
          {iconContent}
        </LinearGradient>
      ) : (
        <View style={[styles.iconBox, { backgroundColor: colors.lockedBackground }]}>
          {iconContent}
        </View>
      )}

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{achievement.title}</Text>

          {unlocked && (
            <View style={styles.check}>
              <Feather name="check" size={10} color={colors.white} />
            </View>
          )}
        </View>

        <Text style={styles.description}>{achievement.description}</Text>

        {unlocked ? <Text style={styles.date}>{dateText}</Text> : null}
      </View>

      {!unlocked && <Feather name="lock" size={20} color={colors.lockIcon} />}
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
    shadowColor: colors.cardShadowLight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },

  cardUnlocked: {
    borderColor: colors.noticeBorder,
  },

  cardLocked: {
    borderColor: colors.border,
    opacity: 0.6,
  },

  iconBox: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emoji: {
    fontSize: 24,
    lineHeight: 30,
  },

  emojiLocked: {
    opacity: 0.5,
  },

  body: {
    flex: 1,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  title: {
    ...typography.statusTitle,
    color: colors.text,
  },

  check: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  description: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: 2,
  },

  date: {
    ...typography.smallMedium,
    color: colors.primary,
    marginTop: spacing.xs,
  },
});