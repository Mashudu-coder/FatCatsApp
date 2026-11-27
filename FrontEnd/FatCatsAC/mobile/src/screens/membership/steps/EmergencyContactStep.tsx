import { StyleSheet, Text, View } from 'react-native';
import Input from '../../../components/Input';
import { colors, radius, spacing, typography } from '../../../theme';
import type { ApplicationStepProps } from '../applicationForm';

// One line in the summary. It is hidden when there is no value.
function SummaryRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;

  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
  );
}

export default function EmergencyContactStep({
  form,
  onChange,
}: ApplicationStepProps) {
  const fullName = `${form.firstName} ${form.surname}`.trim();

  return (
    <View style={styles.container}>
      <Input
        label="Residential Address"
        placeholder="14 Berea Rd, Johannesburg"
        value={form.address}
        onChangeText={(text) => onChange({ address: text })}
        autoCapitalize="words"
      />

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>Emergency Contact</Text>

        <View style={styles.cardFields}>
          <Input
            label="Contact Name"
            placeholder="Siphamandla Zulu"
            value={form.emergencyName}
            onChangeText={(text) => onChange({ emergencyName: text })}
            autoCapitalize="words"
          />

          <Input
            label="Contact Number"
            placeholder="082 331 7700"
            value={form.emergencyPhone}
            onChangeText={(text) => onChange({ emergencyPhone: text })}
            keyboardType="phone-pad"
          />
        </View>
      </View>

      {/* Read-only summary of what was typed in steps 1 and 2 */}
      <View style={styles.card}>
        <Text style={styles.sectionLabel}>Application Summary</Text>

        <View style={styles.summaryRows}>
          <SummaryRow label="Name" value={fullName} />
          <SummaryRow label="Email" value={form.email} />
          <SummaryRow label="Region" value={form.region} />
          <SummaryRow label="Experience" value={form.experience} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.base,
  },

  card: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.cardShadowLight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },

  sectionLabel: {
    ...typography.sectionLabel,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },

  cardFields: {
    gap: spacing.md,
  },

  summaryRows: {
    gap: 6,
  },

  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },

  summaryLabel: {
    ...typography.small,
    color: colors.textMuted,
  },

  summaryValue: {
    ...typography.smallMedium,
    color: colors.text,
    flexShrink: 1,
    textAlign: 'right',
  },
});