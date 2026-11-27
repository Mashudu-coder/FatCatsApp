import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  onBack: () => void;
};

export default function ScreenHeader({ title, subtitle, onBack }: ScreenHeaderProps) {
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
      <Pressable
        onPress={onBack}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Back"
        style={styles.backButton}
      >
        <Feather name="arrow-left" size={20} color={colors.whiteMuted} />
        <Text style={styles.backText}>Back</Text>
      </Pressable>

      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.base,
  },

  backText: {
    ...typography.secondary,
    color: colors.whiteMuted,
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
});