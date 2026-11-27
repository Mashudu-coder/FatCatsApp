import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type StatTileProps = {
  value: string;
  label: string;
};

// One of the three see-through tiles in the Member Home header
export default function StatTile({ value, label }: StatTileProps) {
  return (
    <View
      accessible
      accessibilityLabel={`${value} ${label}`}
      style={styles.tile}
    >
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.statTileFill,
  },

  value: {
    ...typography.statValue,
    color: colors.white,
    textAlign: 'center',
  },

  label: {
    ...typography.small,
    color: colors.whiteLabel,
    textAlign: 'center',
  },
});