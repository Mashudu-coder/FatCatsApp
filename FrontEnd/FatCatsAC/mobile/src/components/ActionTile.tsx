import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type ActionTileProps = {
  emoji: string;
  label: string;
  onPress: () => void;
};

export default function ActionTile({ emoji, label, onPress }: ActionTileProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
    >
      {/* The label is the accessible name, so the emoji is decoration */}
      <Text
        style={styles.emoji}
        accessibilityElementsHidden
        importantForAccessibility="no"
      >
        {emoji}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  pressed: {
    transform: [{ scale: 0.95 }],
  },

  emoji: {
    fontSize: 20,
    lineHeight: 26,
  },

  label: {
    ...typography.smallMedium,
    color: colors.text,
    textAlign: 'center',
  },
});