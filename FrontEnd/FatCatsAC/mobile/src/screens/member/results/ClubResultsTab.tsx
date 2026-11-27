import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { clubResults } from '../../../data/results';
import { colors, radius, shadows, spacing, typography } from '../../../theme';
import { formatShortDate, parseDate } from '../../../utils/date';

// The round rank number. Rank 1 is crimson.
function RankCircle({ rank }: { rank: number }) {
  const first = rank === 1;
  const number = (
    <Text
      style={[
        styles.rankText,
        { color: first ? colors.white : colors.textMuted },
      ]}
    >
      {rank}
    </Text>
  );

  if (first) {
    return (
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.rank}
      >
        {number}
      </LinearGradient>
    );
  }

  return (
    <View style={[styles.rank, { backgroundColor: colors.background }]}>
      {number}
    </View>
  );
}

export default function ClubResultsTab() {
  return (
    <View style={styles.container}>
      <View style={styles.raceCard}>
        <Text style={styles.raceName}>{clubResults.race}</Text>
        <Text style={styles.raceDate}>
          {formatShortDate(parseDate(clubResults.date))}
        </Text>

        <View style={styles.chips}>
          {clubResults.distances.map((distance) => (
            <View key={distance} style={styles.chip}>
              <Text style={styles.chipText}>{distance}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.list}>
        {clubResults.results.map((runner, index) => (
          <View
            key={runner.name}
            accessible
            accessibilityLabel={
              `Rank ${index + 1}, ${runner.name}, ${runner.category}, ` +
              `position ${runner.position} overall, time ${runner.time}`
            }
            style={styles.row}
          >
            <RankCircle rank={index + 1} />

            <View style={styles.rowText}>
              <Text style={styles.name}>{runner.name}</Text>
              <Text style={styles.meta}>
                {runner.category} · #{runner.position} overall
              </Text>
            </View>

            <Text style={styles.time}>{runner.time}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.base,
  },

  raceCard: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  raceName: {
    ...typography.condensedHeading,
    color: colors.text,
  },

  raceDate: {
    ...typography.small,
    color: colors.textMuted,
  },

  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },

  chip: {
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    backgroundColor: colors.noticeBackground,
  },

  chipText: {
    ...typography.label,
    color: colors.primary,
  },

  list: {
    gap: spacing.sm,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  rank: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rankText: {
    ...typography.rowTime,
  },

  rowText: {
    flex: 1,
  },

  name: {
    ...typography.stepTitle,
    color: colors.text,
  },

  meta: {
    ...typography.small,
    color: colors.textMuted,
  },

  time: {
    ...typography.rowTime,
    color: colors.primary,
  },
});