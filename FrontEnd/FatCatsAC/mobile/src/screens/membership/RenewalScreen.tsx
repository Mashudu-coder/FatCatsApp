import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Button from '../../components/Button';
import InfoRow from '../../components/InfoRow';
import ScreenHeader from '../../components/ScreenHeader';
import { currentMember, memberMembership } from '../../data/member';
import { colors, radius, spacing, typography } from '../../theme';

export default function RenewalScreen() {
  const router = useRouter();

  const details = [
    { label: 'Name', value: `${currentMember.firstName} ${currentMember.surname}` },
    { label: 'Membership No.', value: currentMember.membershipNumber },
    { label: 'Region', value: currentMember.region },
    { label: 'Email', value: 'lifa@example.co.za' },
  ];

  const summary = [
    { label: 'Renewal Year', value: String(memberMembership.renewalYear) },
    { label: 'Membership Status', value: 'Current membership active' },
    { label: 'Renewal Fee', value: memberMembership.fee },
    { label: 'Valid Until', value: `31 December ${memberMembership.renewalYear}` },
  ];

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScreenHeader
        title="Renew Membership"
        subtitle={`${memberMembership.renewalYear} Membership Year`}
        onBack={() => router.replace('/member-membership')}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Your Details</Text>
          {details.map((row, index) => (
            <InfoRow key={row.label} {...row} divider={index < details.length - 1} />
          ))}
        </View>

        <View style={styles.outlinedCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderText}>Renewal Summary</Text>
          </View>
          {summary.map((row, index) => (
            <InfoRow key={row.label} {...row} divider={index < summary.length - 1} />
          ))}
        </View>

        <View style={styles.notice}>
          <Feather
            name="info"
            size={16}
            color={colors.amber}
            style={styles.noticeIcon}
          />
          <Text style={styles.noticeText}>
            Make your membership payment directly into the official Fat Cats
            bank account using your banking app, then submit your Proof of
            Payment.
          </Text>
        </View>

        <Button
          title="View Payment Instructions"
          onPress={() =>
            router.navigate({
              pathname: '/member-membership-payment',
              params: { renewal: '1' },
            })
          }
        />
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
    padding: spacing.lg,
    gap: spacing.base,
  },

  card: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    shadowColor: colors.shadowCard,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },

  sectionLabel: {
    ...typography.groupLabel,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },

  outlinedCard: {
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    overflow: 'hidden',
    shadowColor: colors.shadowCard,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },

  cardHeader: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    backgroundColor: colors.noticeBackground,
    borderBottomWidth: 1,
    borderBottomColor: colors.noticeBorder,
  },

  cardHeaderText: {
    ...typography.groupLabel,
    color: colors.primary,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.amberBackground,
    borderWidth: 1,
    borderColor: colors.amberBorder,
  },

  noticeIcon: {
    marginTop: 2,
  },

  noticeText: {
    ...typography.small,
    lineHeight: 18,
    color: colors.textMuted,
    flex: 1,
  },
});