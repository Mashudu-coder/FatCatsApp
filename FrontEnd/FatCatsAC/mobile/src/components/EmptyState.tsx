import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type EmptyStateProps = {
  emoji: string;
  message: string;
};

export default function EmptyState({ emoji, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text
        style={styles.emoji}
        accessibilityElementsHidden
        importantForAccessibility="no"
      >
        {emoji}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },

  emoji: {
    fontSize: 36,
    lineHeight: 44,
    marginBottom: spacing.md,
  },

  message: {
    ...typography.secondaryMedium,
    color: colors.textMuted,
    textAlign: 'center',
  },
});