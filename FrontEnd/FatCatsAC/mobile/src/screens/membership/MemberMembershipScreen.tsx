import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Button from '../../components/Button';
import DigitalMembershipCard from '../../components/DigitalMembershipCard';
import ScreenHeader from '../../components/ScreenHeader';
import StatusBadge from '../../components/StatusBadge';
import { useMembership } from '../../context/MembershipContext';
import {
  currentMember,
  memberMembership,
  membershipHistory,
  membershipStatusLabels,
} from '../../data/member';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { formatShortDate, parseDate, shortMonth } from '../../utils/date';

const toneByColor = (color: string): 'success' | 'warning' | 'error' | 'brand' => {
  if (color === '#2E7D32') return 'success';
  if (color === '#F57F17') return 'warning';
  if (color === '#C62828') return 'error';
  return 'brand';
};

export default function MemberMembershipScreen() {
  const router = useRouter();
  const { status } = useMembership();

  const s = membershipStatusLabels[status];
  const validUntil = formatShortDate(parseDate(memberMembership.validUntil));
  const since = parseDate('2021-03-15'); // matches currentMember.memberSince

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/member-profile');
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScreenHeader
        title="Membership"
        subtitle="Fat Cats Athletic Club"
        onBack={goBack}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <DigitalMembershipCard
          name={`${currentMember.firstName} ${currentMember.surname}`}
          membershipNumber={currentMember.membershipNumber}
          region={currentMember.region}
          memberSince={`${shortMonth(since)} ${since.getFullYear()}`}
          status={s.label}
          dotColor={s.dot}
        />

        <View style={styles.card}>
          <View style={styles.statusHeaderRow}>
            <View>
              <Text style={styles.yearLabel}>{memberMembership.year} Membership</Text>
              <View style={styles.statusRow}>
                <View style={[styles.dot, { backgroundColor: s.dot }]} />
                <Text style={[styles.statusText, { color: s.color }]}>{s.label}</Text>
              </View>
            </View>

            <StatusBadge
              label={`Valid until ${validUntil}`}
              tone={toneByColor(s.color)}
            />
          </View>

          {memberMembership.renewalAvailable ? (
            <>
              <View style={styles.renewalNotice}>
                <Text style={styles.renewalTitle}>
                  Renewal open for {memberMembership.renewalYear}
                </Text>
                <Text style={styles.renewalBody}>
                  Renew your membership before 31 December {memberMembership.year} to
                  stay active.
                </Text>
              </View>

              <Button
                title={`Renew Membership for ${memberMembership.renewalYear}`}
                onPress={() => router.navigate('/member-renew')}
              />
            </>
          ) : null}
        </View>

        <View>
          <Text style={styles.historyLabel}>Membership History</Text>

          {membershipHistory.map((entry) => (
            <View key={entry.year} style={styles.historyRow}>
              <View>
                <Text style={styles.historyYear}>{entry.year} Membership</Text>
                <Text style={styles.historyDate}>{entry.date}</Text>
              </View>

              <StatusBadge
                label={entry.status}
                tone={entry.status === 'Active' ? 'success' : 'brand'}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.base,
    gap: spacing.base,
  },

  card: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  statusHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.md,
  },

  yearLabel: {
    ...typography.fieldLabel,
    color: colors.textMuted,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  statusText: {
    ...typography.statusTitle,
  },

  renewalNotice: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.amberBackground,
    borderWidth: 1,
    borderColor: colors.amberBorder,
    marginBottom: spacing.md,
  },

  renewalTitle: {
    ...typography.noticeTitle,
    color: colors.amber,
    marginBottom: 2,
  },

  renewalBody: {
    ...typography.small,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },

  historyLabel: {
    ...typography.groupLabel,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },

  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  historyYear: {
    ...typography.stepTitle,
    color: colors.text,
  },

  historyDate: {
    ...typography.small,
    color: colors.textMuted,
  },
});