import { StyleSheet, Text, View } from 'react-native';
import { useResults } from '../../../context/ResultsContext';
import { memberStats } from '../../../data/member';
import { sortByNewest } from '../../../data/results';
import { colors, radius, shadows, spacing, typography } from '../../../theme';
import { formatShortDate, parseDate } from '../../../utils/date';

function StatisticCard({
  icon,
  value,
  label,
}: {
  icon: string;
  value: string;
  label: string;
}) {
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={styles.statCard}
    >
      <Text style={styles.statIcon}>{icon}</Text>
      <View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </View>
  );
}

export default function StatisticsTab() {
  const { results } = useResults();
  const verified = sortByNewest(results.filter((r) => r.status === 'verified'));

  const cards = [
    { icon: '🏁', value: String(memberStats.races), label: 'Races Completed' },
    { icon: '✓', value: String(memberStats.verified), label: 'Verified Results' },
    { icon: '📏', value: memberStats.totalDistance, label: 'Total Distance' },
    { icon: '⚡', value: memberStats.averagePace10K, label: 'Avg Pace (10K)' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        <View style={styles.gridRow}>
          {cards.slice(0, 2).map((card) => (
            <StatisticCard key={card.label} {...card} />
          ))}
        </View>
        <View style={styles.gridRow}>
          {cards.slice(2).map((card) => (
            <StatisticCard key={card.label} {...card} />
          ))}
        </View>
      </View>

      <Text accessibilityRole="header" style={styles.heading}>
        Race History
      </Text>

      <View style={styles.history}>
        {verified.map((result) => (
          <View
            key={result.id}
            accessible
            accessibilityLabel={
              `${result.raceName}, ${result.distance}, ` +
              `${formatShortDate(parseDate(result.date))}, ` +
              `time ${result.time}, pace ${result.pace}`
            }
            style={styles.historyRow}
          >
            <View style={styles.historyLeft}>
              <Text style={styles.historyRace}>{result.raceName}</Text>
              <Text style={styles.historyMeta}>
                {result.distance} · {formatShortDate(parseDate(result.date))}
              </Text>
            </View>

            <View style={styles.historyRight}>
              <Text style={styles.historyTime}>{result.time}</Text>
              <Text style={styles.historyMeta}>{result.pace}</Text>
            </View>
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

  grid: {
    gap: spacing.md,
  },

  gridRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  statCard: {
    flex: 1,
    gap: spacing.sm,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  statIcon: {
    fontSize: 20,
    lineHeight: 26,
  },

  statValue: {
    ...typography.statCardValue,
    color: colors.primary,
  },

  statLabel: {
    ...typography.small,
    color: colors.textMuted,
  },

  heading: {
    ...typography.sectionTitle,
    color: colors.text,
    marginTop: spacing.xs,
  },

  history: {
    gap: spacing.sm,
  },

  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  historyLeft: {
    flex: 1,
  },

  historyRight: {
    alignItems: 'flex-end',
  },

  historyRace: {
    ...typography.stepTitle,
    color: colors.text,
  },

  historyTime: {
    ...typography.rowTime,
    color: colors.primary,
  },

  historyMeta: {
    ...typography.small,
    color: colors.textMuted,
  },
});