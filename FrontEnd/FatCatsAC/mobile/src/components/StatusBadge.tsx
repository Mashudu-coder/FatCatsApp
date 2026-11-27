import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

// brand = crimson (event category), success = green, warning = amber, error = red
type Tone = 'brand' | 'success' | 'warning' | 'error';

type StatusBadgeProps = {
  label: string;
  tone: Tone;
  medium?: boolean; // Figma uses a slightly lighter weight for "Going ✓" on Home
};

const toneColors: { [key in Tone]: { background: string; text: string } } = {
  brand: { background: colors.noticeBackground, text: colors.primary },
  success: { background: colors.successBackground, text: colors.success },
  warning: { background: colors.amberBackground, text: colors.amber },
  error: { background: colors.errorBackground, text: colors.error },
};

export default function StatusBadge({
  label,
  tone,
  medium = false,
}: StatusBadgeProps) {
  const palette = toneColors[tone];

  return (
    <View style={[styles.badge, { backgroundColor: palette.background }]}>
      <Text
        style={[
          medium ? typography.smallMedium : typography.label,
          { color: palette.text },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 999,
  },
});