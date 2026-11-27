import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type MetricTileProps = {
  icon: string;
  value: string;
  label: string;
  alertCount?: number; // shows a small red badge when greater than 0
};

// One of the 4 metric tiles in the Admin Dashboard header
export default function MetricTile({ icon, value, label, alertCount = 0 }: MetricTileProps) {
  return (
    <View
      accessible
      accessibilityLabel={
        alertCount > 0 ? `${label}: ${value}, ${alertCount} need attention` : `${label}: ${value}`
      }
      style={styles.tile}
    >
      {alertCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{alertCount}</Text>
        </View>
      )}
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.statTileFill,
  },

  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 3,
    borderRadius: 8,
    backgroundColor: colors.badgeRed,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    ...typography.badgeText,
    fontSize: 9,
    color: colors.white,
  },

  icon: {
    fontSize: 16,
    marginBottom: 2,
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