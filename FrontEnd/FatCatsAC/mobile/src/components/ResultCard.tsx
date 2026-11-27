import { StyleSheet, Text, View } from 'react-native';
import type { RaceResult } from '../data/results';
import { formatShortDate, parseDate } from '../utils/date';
import { colors, radius, shadows, spacing, typography } from '../theme';
import StatPill from './StatPill';
import StatusBadge from './StatusBadge';

type ResultCardProps = {
  result: RaceResult;
};

// The Home screen only shows verified results, so the badge always says
// "Verified". Pending and rejected results come with the Results tab.
export default function ResultCard({ result }: ResultCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.meta}>
          <Text style={styles.raceName}>{result.raceName}</Text>
          <Text style={styles.distanceDate}>
            {result.distance} · {formatShortDate(parseDate(result.date))}
          </Text>
        </View>

        <StatusBadge label="Verified" tone="success" />
      </View>

      <View style={styles.pills}>
        <StatPill value={result.time} label="Time" />
        <StatPill value={result.pace} label="Pace" />
        <StatPill value={`#${result.position}`} label="Position" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.md,
  },

  meta: {
    flex: 1,
  },

  raceName: {
    ...typography.statusTitle,
    color: colors.text,
  },

  distanceDate: {
    ...typography.small,
    color: colors.textMuted,
  },

  pills: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});