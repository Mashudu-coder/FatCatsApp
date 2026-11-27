import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, radius, typography } from '../theme';

type NotificationButtonProps = {
  unreadCount: number;
  onPress: () => void;
};

// The see-through bell button in the Member Home header
export default function NotificationButton({
  unreadCount,
  onPress,
}: NotificationButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={
        unreadCount > 0
          ? `Notifications, ${unreadCount} unread`
          : 'Notifications'
      }
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Feather name="bell" size={20} color={colors.white} />

      {unreadCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{unreadCount}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.statTileFill,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pressed: {
    opacity: 0.7,
  },

  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 4,
    borderRadius: 10,
    backgroundColor: colors.badgeRed,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    ...typography.badgeText,
    color: colors.white,
  },
});