import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatShortDate, parseDate } from '../utils/date';
import { colors, radius, shadows, spacing, typography } from '../theme';
import StatusBadge from './StatusBadge';

type MembershipCardProps = {
  year: number;
  validUntil: string; // "YYYY-MM-DD"
  renewalYear?: number;
  renewalAvailable?: boolean;
  onPress: () => void;
};

// This is the ACTIVE design from Figma. The other membership states
// (pending, payment required, expired...) come with the Membership screen.
export default function MembershipCard({
  year,
  validUntil,
  renewalYear,
  renewalAvailable = false,
  onPress,
}: MembershipCardProps) {
  const validText = `Valid until ${formatShortDate(parseDate(validUntil))}`;
  const showRenewal = renewalAvailable && renewalYear !== undefined;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={
        `Membership, active, ${year} membership, ${validText}` +
        (showRenewal ? `, ${renewalYear} renewal available` : '')
      }
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.statusRow}>
        <View style={styles.dot} />
        <Text style={styles.statusLabel}>Active · {year} Membership</Text>
        <StatusBadge label="Active" tone="success" />
      </View>

      <Text style={styles.validUntil}>{validText}</Text>

      {showRenewal ? (
        <View style={styles.renewal}>
          <Text style={styles.renewalText}>
            {renewalYear} renewal available →
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    ...shadows.card,
  },

  pressed: {
    transform: [{ scale: 0.98 }],
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.successDot,
  },

  statusLabel: {
    ...typography.statusTitle,
    color: colors.text,
    flex: 1,
  },

  validUntil: {
    ...typography.small,
    color: colors.textMuted,
  },

  renewal: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },

  renewalText: {
    ...typography.label,
    color: colors.amber,
  },
});