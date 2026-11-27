import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type QuickActionTileProps = {
  emoji: string;
  label: string;
  onPress: () => void;
  primary?: boolean;
};

export default function QuickActionTile({
  emoji,
  label,
  onPress,
  primary = false,
}: QuickActionTileProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.tile,
        primary ? styles.primary : styles.regular,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={styles.emoji}
        accessibilityElementsHidden
        importantForAccessibility="no"
      >
        {emoji}
      </Text>
      <Text style={[styles.label, { color: primary ? colors.white : colors.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.base,
    borderRadius: radius.lg,
  },

  primary: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },

  regular: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  pressed: {
    transform: [{ scale: 0.95 }],
  },

  emoji: {
    fontSize: 24,
    lineHeight: 30,
  },

  label: {
    ...typography.stepTitle,
    textAlign: 'center',
  },
});