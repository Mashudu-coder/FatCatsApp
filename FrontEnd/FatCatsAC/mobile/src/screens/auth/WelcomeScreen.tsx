import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import Button from '../../components/Button';
import RunnerIcon from '../../components/RunnerIcon';
import { colors, radius, spacing, typography } from '../../theme';

const GLOW_SIZE = 288;

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* TOP: crimson hero (about 58% of the screen) */}
      <LinearGradient
        colors={[colors.primary, colors.primaryDark, colors.primaryDarkest]}
        locations={[0, 0.7, 1]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={styles.topSection}
      >
        {/* Soft glow behind the content (decorative) */}
        <View style={styles.glowOverlay} pointerEvents="none">
          <Svg width={GLOW_SIZE} height={GLOW_SIZE} style={styles.glow}>
            <Defs>
              <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={colors.white} stopOpacity={0.1} />
                <Stop offset="1" stopColor={colors.white} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle
              cx={GLOW_SIZE / 2}
              cy={GLOW_SIZE / 2}
              r={GLOW_SIZE / 2}
              fill="url(#glow)"
            />
          </Svg>
        </View>

        <View
          style={[
            styles.content,
            {
              paddingTop: Math.max(
                spacing.huge + spacing.base,
                insets.top + spacing.base
              ),
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <RunnerIcon />
          </View>

          <View style={styles.textGroup}>
            <Text style={styles.brandLabel}>Fat Cats</Text>
            <Text style={styles.brandTitle}>ATHLETIC CLUB</Text>
            <Text style={styles.tagline}>
              Your official club companion for races, results, and records.
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* BOTTOM: actions (about 42% of the screen) */}
      <View
        style={[
          styles.bottomActions,
          { paddingBottom: spacing.xl + insets.bottom },
        ]}
      >
        <Button title="Sign In" onPress={() => router.push('/login')} />

        <Button
          title="Join Fat Cats"
          variant="outline"
          onPress={() => router.push('/membership-intro')}
        />

        <Pressable
          onPress={() => router.push('/register')}
          accessibilityRole="button"
          accessibilityLabel="Already applied? Create Account"
          style={({ pressed }) => [
            styles.ghostButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.ghostText}>
            Already applied?{' '}
            <Text style={styles.ghostAccent}>Create Account</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // ----- Top section -----
  topSection: {
    flex: 1.4,
    borderBottomLeftRadius: radius.xxl,
    borderBottomRightRadius: radius.xxl,
    overflow: 'hidden',
  },

   glowOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  glow: {
    position: 'absolute',
    top: '33%',
    left: '50%',
    marginLeft: -GLOW_SIZE / 2,
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: spacing.huge,
    paddingHorizontal: spacing.xxl,
  },

  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: radius.lg,
    backgroundColor: colors.glassFill,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    shadowColor: colors.shadowDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 12,
  },

  textGroup: {
    alignItems: 'center',
  },

  brandLabel: {
    ...typography.brandLabel,
    color: colors.whiteSoft,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },

  brandTitle: {
    ...typography.brandTitle,
    color: colors.white,
    textAlign: 'center',
  },

  tagline: {
    ...typography.tagline,
    color: colors.whiteSoft,
    textAlign: 'center',
    maxWidth: 220,
    marginTop: spacing.md,
  },

  // ----- Bottom section -----
  bottomActions: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.md,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.background,
  },

  ghostButton: {
    paddingVertical: 14,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pressed: {
    transform: [{ scale: 0.95 }],
  },

  ghostText: {
    ...typography.secondaryMedium,
    color: colors.textMuted,
    textAlign: 'center',
  },

  ghostAccent: {
    ...typography.secondarySemiBold,
    color: colors.primary,
  },
});