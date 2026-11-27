import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type InfoRowProps = {
  label: string;
  value: string;
  highlight?: boolean; // crimson monospace value, e.g. the payment reference
  onCopy?: () => void; // shows a Copy button when given
  copied?: boolean;
  divider?: boolean;
};

export default function InfoRow({
  label,
  value,
  highlight = false,
  onCopy,
  copied = false,
  divider = true,
}: InfoRowProps) {
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={[styles.row, divider && styles.divider]}
    >
      <View style={styles.text}>
        <Text style={styles.label}>{label}</Text>
        <Text
          style={[
            highlight ? styles.valueHighlight : styles.value,
          ]}
        >
          {value}
        </Text>
      </View>

      {onCopy ? (
        <Pressable
          onPress={onCopy}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={copied ? `Copied ${label}` : `Copy ${label}`}
          style={[styles.copyButton, copied && styles.copyButtonDone]}
        >
          <Text style={[styles.copyText, copied && styles.copyTextDone]}>
            {copied ? '✓ Copied' : 'Copy'}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },

  divider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },

  text: {
    flex: 1,
  },

  label: {
    ...typography.small,
    color: colors.textMuted,
  },

  value: {
    ...typography.secondarySemiBold,
    color: colors.text,
    marginTop: 2,
  },

  valueHighlight: {
    ...typography.cardNumber,
    color: colors.primary,
    marginTop: 2,
  },

  copyButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.background,
  },

  copyButtonDone: {
    backgroundColor: colors.successBackground,
  },

  copyText: {
    ...typography.smallMedium,
    color: colors.textMuted,
  },

  copyTextDone: {
    color: colors.success,
  },
});