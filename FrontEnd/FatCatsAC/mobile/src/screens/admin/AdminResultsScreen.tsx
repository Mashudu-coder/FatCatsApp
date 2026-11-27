import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '../../components/EmptyState';
import { useAdminResults } from '../../context/AdminResultsContext';
import { useResults } from '../../context/ResultsContext';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { formatShortDate, parseDate } from '../../utils/date';

export default function AdminResultsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { pendingResults, removeResult } = useAdminResults();
  const { verifyByRace } = useResults();

  const quickApprove = (id: string, raceName: string) => {
    verifyByRace(raceName);
    removeResult(id);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[styles.header, { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) }]}
      >
        <Text accessibilityRole="header" style={styles.title}>Result Verification</Text>
        <Text style={styles.subtitle}>{pendingResults.length} pending review</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {pendingResults.length === 0 ? (
          <EmptyState emoji="✅" message="All results verified — no pending submissions" />
        ) : (
          pendingResults.map((result) => (
            <Pressable
              key={result.id}
              onPress={() => router.navigate({ pathname: '/admin-review-result', params: { id: result.id } })}
              style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            >
              <View style={styles.topRow}>
                <View style={styles.member}>
                  <LinearGradient colors={[colors.memberAvatarStart, colors.memberAvatarEnd]} style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {result.memberName.split(' ').map((n) => n[0]).join('')}
                    </Text>
                  </LinearGradient>
                  <View>
                    <Text style={styles.memberName}>{result.memberName}</Text>
                    <Text style={styles.race}>{result.race}</Text>
                    <Text style={styles.meta}>
                      {result.distance} · {formatShortDate(parseDate(result.date))}
                    </Text>
                  </View>
                </View>
                <View style={styles.pendingPill}>
                  <Text style={styles.pendingText}>Pending</Text>
                </View>
              </View>

              <View style={styles.stats}>
                <StatCell label="Time" value={result.time} />
                <StatCell label="Overall" value={`#${result.overallPosition}`} />
                <StatCell label="Pace" value={result.pace} />
              </View>

              <View style={styles.proofRow}>
                <Feather name="file-text" size={14} color={colors.textMuted} />
                <Text style={styles.proofText}>Proof: {result.proof}</Text>
              </View>

              <View style={styles.actions}>
                <Pressable
                  onPress={() => quickApprove(result.id, result.race)}
                  style={styles.approveButton}
                >
                  <Text style={styles.approveText}>✓ Approve</Text>
                </Pressable>
                <Pressable
                  onPress={() => router.navigate({ pathname: '/admin-review-result', params: { id: result.id } })}
                  style={styles.reviewButton}
                >
                  <Text style={styles.reviewText}>Review</Text>
                </Pressable>
              </View>
            </Pressable>
          ))
        )}
      </ScrollView>
    </View>
  );
}

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statCell}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  title: { ...typography.tabTitle, color: colors.white },
  subtitle: { ...typography.secondary, color: colors.whiteMuted, marginTop: 2 },
  list: { padding: spacing.base, gap: spacing.md, flexGrow: 1 },
  card: { padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, ...shadows.card },
  pressed: { transform: [{ scale: 0.98 }] },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md, marginBottom: spacing.md },
  member: { flexDirection: 'row', gap: spacing.sm, flex: 1 },
  avatar: { width: 28, height: 28, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.label, color: colors.primary },
  memberName: { ...typography.stepTitle, color: colors.text },
  race: { ...typography.secondary, color: colors.textBody },
  meta: { ...typography.small, color: colors.textMuted },
  pendingPill: { paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: 999, backgroundColor: colors.amberBackground },
  pendingText: { ...typography.label, color: colors.amber },
  stats: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  statCell: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background },
  statValue: { ...typography.dateDaySmall, color: colors.text },
  statLabel: { ...typography.small, color: colors.textMuted },
  proofRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background, marginBottom: spacing.md },
  proofText: { ...typography.small, color: colors.textBody },
  actions: { flexDirection: 'row', gap: spacing.sm },
  approveButton: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.success },
  approveText: { ...typography.secondarySemiBold, color: colors.white },
  reviewButton: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.errorBackground, borderWidth: 1, borderColor: colors.adminBorder },
  reviewText: { ...typography.secondarySemiBold, color: colors.error },
});