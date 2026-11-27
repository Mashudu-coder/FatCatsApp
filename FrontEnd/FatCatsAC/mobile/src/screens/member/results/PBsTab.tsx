import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { personalBests } from '../../../data/results';
import type { PersonalBest } from '../../../data/results';
import { colors, radius, shadows, spacing, typography } from '../../../theme';
import { formatShortDate, parseDate } from '../../../utils/date';

function PersonalBestCard({ pb }: { pb: PersonalBest }) {
  const dateText = formatShortDate(parseDate(pb.date));

  return (
    <View
      accessible
      accessibilityLabel={
        `${pb.distance} personal best, ${pb.time}, ${pb.race}, ${dateText}` +
        (pb.isNew ? ', new personal best' : '')
      }
      style={styles.card}
    >
      {pb.isNew ? (
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBox}
        >
          <Text style={styles.emoji}>🏆</Text>
        </LinearGradient>
      ) : (
        <View style={[styles.iconBox, { backgroundColor: colors.background }]}>
          <Text style={styles.emoji}>🏃</Text>
        </View>
      )}

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.distance}>{pb.distance}</Text>
          {pb.isNew ? (
            <View style={styles.newPill}>
              <Text style={styles.newText}>NEW PB</Text>
            </View>
          ) : null}
        </View>

        <Text
          style={[
            styles.time,
            { color: pb.isNew ? colors.primary : colors.text },
          ]}
        >
          {pb.time}
        </Text>
        <Text style={styles.race}>
          {pb.race} · {dateText}
        </Text>
      </View>
    </View>
  );
}

export default function PBsTab() {
  return (
    <View style={styles.list}>
      <Text style={styles.note}>Based on verified results only</Text>

      {personalBests.map((pb) => (
        <PersonalBestCard key={pb.distance} pb={pb} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },

  note: {
    ...typography.small,
    color: colors.textMuted,
    paddingHorizontal: 2,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  iconBox: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emoji: {
    fontSize: 20,
    lineHeight: 26,
  },

  body: {
    flex: 1,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  distance: {
    ...typography.statValue,
    color: colors.text,
  },

  newPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },

  newText: {
    ...typography.smallBold,
    color: colors.white,
  },

  time: {
    ...typography.pbTime,
  },

  race: {
    ...typography.small,
    color: colors.textMuted,
  },
});