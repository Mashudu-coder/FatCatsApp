import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type StatPillProps = {
  value: string;
  label: string;
};

// One of the three small boxes under a race result: Time, Pace, Position
export default function StatPill({ value, label }: StatPillProps) {
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={styles.pill}
    >
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },

  value: {
    ...typography.pillValue,
    color: colors.text,
    textAlign: 'center',
  },

  label: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
  },
});