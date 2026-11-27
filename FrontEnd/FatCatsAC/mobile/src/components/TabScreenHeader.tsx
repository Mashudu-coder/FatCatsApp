import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '../theme';

type TabScreenHeaderProps = {
  title: string;
  subtitle?: string;
  right?: ReactNode; // for example a close button
};

// The crimson header at the top of the Events, Results, Notifications... screens
export default function TabScreenHeader({
  title,
  subtitle,
  right,
}: TabScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryDark]}
      start={{ x: 0.3, y: 0 }}
      end={{ x: 0.7, y: 1 }}
      style={[
        styles.header,
        { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) },
      ]}
    >
      <View style={styles.text}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      {right ? <View style={styles.right}>{right}</View> : null}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },

  text: {
    flex: 1,
  },

  title: {
    ...typography.tabTitle,
    color: colors.white,
  },

  subtitle: {
    ...typography.secondary,
    color: colors.whiteMuted,
    marginTop: 2,
  },

  right: {
    marginTop: spacing.xs,
  },
});