import { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, typography } from '../theme';

type FeatherName = ComponentProps<typeof Feather>['name'];
type Role = 'member' | 'admin' | 'superAdmin';

type PrototypeRoleButtonProps = {
  role: Role;
  title: string;
  subtitle: string;
  onPress: () => void;
};

type RoleStyle = {
  icon: FeatherName;
  iconColor: string;
  iconBackground: string;
};

// Icon and colors for each role (from Figma)
const roleConfig: { [key in Role]: RoleStyle } = {
  member: {
    icon: 'user',
    iconColor: colors.primary,
    iconBackground: colors.memberIconBackground,
  },
  admin: {
    icon: 'briefcase',
    iconColor: colors.adminIcon,
    iconBackground: colors.adminIconBackground,
  },
  superAdmin: {
    icon: 'shield',
    iconColor: colors.white,
    iconBackground: colors.glassIcon,
  },
};

export default function PrototypeRoleButton({
  role,
  title,
  subtitle,
  onPress,
}: PrototypeRoleButtonProps) {
  const config = roleConfig[role];
  const isSuper = role === 'superAdmin';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}`}
      style={({ pressed }) => [
        styles.button,
        isSuper ? styles.superAdmin : styles.regular,
        pressed && styles.pressed,
      ]}
    >
      {isSuper && (
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: radius.md }]}
        />
      )}

      <View style={[styles.iconBox, { backgroundColor: config.iconBackground }]}>
        <Feather name={config.icon} size={16} color={config.iconColor} />
      </View>

      <View style={styles.labels}>
        <Text
          numberOfLines={1}
          style={[styles.title, isSuper && styles.titleSuper]}
        >
          {title}
        </Text>
        <Text
          numberOfLines={1}
          style={[styles.subtitle, isSuper && styles.subtitleSuper]}
        >
          {subtitle}
        </Text>
      </View>

      <Feather
        name="chevron-right"
        size={14}
        color={isSuper ? colors.whiteMuted : colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.base,
    borderRadius: radius.md,
  },

  regular: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.border,
  },

  superAdmin: {
    // No border: the gradient fills the whole button
  },

  pressed: {
    transform: [{ scale: 0.98 }],
  },

  iconBox: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },

  labels: {
    flex: 1,
  },

  title: {
    ...typography.roleTitle,
    color: colors.text,
  },

  titleSuper: {
    color: colors.white,
  },

  subtitle: {
    ...typography.small,
    color: colors.textMuted,
  },

  subtitleSuper: {
    color: colors.whiteMuted,
  },
});