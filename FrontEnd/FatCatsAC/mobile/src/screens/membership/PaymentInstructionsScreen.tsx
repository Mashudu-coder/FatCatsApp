import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Button from '../../components/Button';
import InfoRow from '../../components/InfoRow';
import ScreenHeader from '../../components/ScreenHeader';
import { bankDetails, memberMembership, membershipReference } from '../../data/member';
import { colors, radius, spacing, typography } from '../../theme';

export default function PaymentInstructionsScreen() {
  const router = useRouter();
  const { renewal } = useLocalSearchParams<{ renewal?: string }>();
  const isRenewal = renewal === '1';
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = async (value: string, key: string) => {
    await Clipboard.setStringAsync(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const goBack = () =>
    router.replace(isRenewal ? '/member-renew' : '/member-membership');

  const rows = [
    { label: 'Account Name', value: bankDetails.accountName },
    { label: 'Bank', value: bankDetails.bank },
    { label: 'Account Number', value: bankDetails.accountNumber, key: 'account' },
    { label: 'Branch Code', value: bankDetails.branchCode, key: 'branch' },
    { label: 'Reference', value: membershipReference, key: 'reference', highlight: true },
  ];

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScreenHeader
        title="Membership Payment"
        subtitle={`${memberMembership.renewalYear} ${isRenewal ? 'Renewal' : 'New Membership'}`}
        onBack={goBack}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.instruction}>
            Please make an EFT payment directly into the official Fat Cats
            Athletic Club bank account using your banking app.
          </Text>
        </View>

        <View style={styles.outlinedCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderText}>Official Banking Details</Text>
          </View>
          {rows.map((row, index) => (
            <InfoRow
              key={row.label}
              label={row.label}
              value={row.value}
              highlight={row.highlight}
              divider={index < rows.length - 1}
              onCopy={row.key ? () => copy(row.value, row.key as string) : undefined}
              copied={copiedKey === row.key}
            />
          ))}
        </View>

        <View style={styles.warning}>
          <Feather
            name="alert-triangle"
            size={18}
            color={colors.amber}
            style={styles.warningIcon}
          />
          <View style={styles.warningText}>
            <Text style={styles.warningTitle}>Important</Text>
            <Text style={styles.warningBody}>
              Do not send money through this app. Payment must be made
              directly to the Fat Cats bank account. Use your reference
              number exactly as shown.
            </Text>
          </View>
        </View>

        <View style={styles.feeCard}>
          <View>
            <Text style={styles.feeLabel}>
              {memberMembership.renewalYear} Membership Fee
            </Text>
            <Text style={styles.feeValue}>{memberMembership.fee}</Text>
          </View>

          <View style={styles.feeRight}>
            <Text style={styles.feeLabel}>Valid until</Text>
            <Text style={styles.feeValidUntil}>
              31 Dec {memberMembership.renewalYear}
            </Text>
          </View>
        </View>

        <View style={styles.nextCard}>
          <Text style={styles.nextTitle}>After making your payment</Text>
          <Text style={styles.nextBody}>
            Upload your Proof of Payment below. Your membership will be
            activated once an admin verifies your payment.
          </Text>
        </View>

        <Button
          title="Submit Proof of Payment"
          onPress={() => router.navigate('/member-submit-pop')}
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

  instruction: {
    ...typography.tagline,
    color: colors.textBody,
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

  warning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.amberBackground,
    borderWidth: 1.5,
    borderColor: colors.amberBorder,
  },

  warningIcon: {
    marginTop: 2,
  },

  warningText: {
    flex: 1,
  },

  warningTitle: {
    ...typography.noticeTitle,
    color: colors.amber,
    marginBottom: 2,
  },

  warningBody: {
    ...typography.small,
    lineHeight: 18,
    color: colors.textMuted,
  },

  feeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  feeLabel: {
    ...typography.small,
    color: colors.textMuted,
  },

  feeValue: {
    ...typography.feeAmount,
    color: colors.primary,
  },

  feeRight: {
    alignItems: 'flex-end',
  },

  feeValidUntil: {
    ...typography.secondarySemiBold,
    color: colors.text,
  },

  nextCard: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  nextTitle: {
    ...typography.stepTitle,
    color: colors.text,
    marginBottom: 2,
  },

  nextBody: {
    ...typography.small,
    color: colors.textMuted,
  },
});