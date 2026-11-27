import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import StatPill from '../../../components/StatPill';
import VerificationBadge from '../../../components/VerificationBadge';
import { useResults } from '../../../context/ResultsContext';
import { sortByNewest } from '../../../data/results';
import type { RaceResult } from '../../../data/results';
import { colors, radius, shadows, spacing, typography } from '../../../theme';
import { formatShortDate, parseDate } from '../../../utils/date';

function MyResultCard({ result }: { result: RaceResult }) {
  const pending = result.status === 'pending';

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Text style={styles.race}>{result.raceName}</Text>
          <Text style={styles.meta}>
            {result.distance} · {formatShortDate(parseDate(result.date))}
          </Text>
        </View>

        <VerificationBadge status={result.status} />
      </View>

      {pending ? (
        <View style={styles.pendingRow}>
          <Feather name="clock" size={14} color={colors.amber} />
          <Text style={styles.pendingText}>Awaiting admin verification</Text>
        </View>
      ) : (
        <View style={styles.pills}>
          <StatPill value={result.time} label="Time" />
          <StatPill value={result.pace} label="Pace" />
          <StatPill
            value={result.position > 0 ? `#${result.position}` : '—'}
            label="Overall"
          />
        </View>
      )}

      {result.status === 'rejected' && result.rejectionReason ? (
        <View style={styles.rejection}>
          <Text style={styles.rejectionText}>
            Rejected: {result.rejectionReason}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

export default function MyResultsTab() {
  const { results } = useResults();

  return (
    <View style={styles.list}>
      {sortByNewest(results).map((result) => (
        <MyResultCard key={result.id} result={result} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },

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

  headerText: {
    flex: 1,
  },

  race: {
    ...typography.statusTitle,
    color: colors.text,
  },

  meta: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: 2,
  },

  pills: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  pendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  pendingText: {
    ...typography.small,
    color: colors.amber,
  },

  rejection: {
    marginTop: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.errorBackground,
  },

  rejectionText: {
    ...typography.small,
    color: colors.error,
  },
});