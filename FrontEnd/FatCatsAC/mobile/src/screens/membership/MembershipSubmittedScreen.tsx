import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Polyline } from 'react-native-svg';
import Button from '../../components/Button';
import { membershipSettings, whatHappensNext } from '../../data/membership';
import { colors, radius, spacing, typography } from '../../theme';

export default function MembershipSubmittedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      {/* Centered when it fits, scrolls when the phone is small */}
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + spacing.xl,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
      >
        {/* Success circle */}
        <View
          style={styles.successCircle}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <LinearGradient
            colors={[colors.primary, colors.primaryDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.successGradient}
          />
          <Svg width={44} height={44} viewBox="0 0 24 24" fill="none">
            <Polyline
              points="20,6 9,17 4,12"
              stroke={colors.white}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>

        <Text accessibilityRole="header" style={styles.title}>
          Application Submitted!
        </Text>
        <Text style={styles.body}>
          Your Fat Cats membership application has been submitted
          successfully.
        </Text>

        {/* Status card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={styles.clockBox}>
              <Feather name="clock" size={20} color={colors.amber} />
            </View>

            <View style={styles.statusHeaderText}>
              <Text style={styles.statusTitle}>Pending Review</Text>
              <Text style={styles.statusSubtitle}>
                {membershipSettings.applicationYear} Membership Application
              </Text>
            </View>
          </View>

          <Text style={styles.statusBody}>
            Our administration team will review your application. You will
            be notified when there is an update.
          </Text>

          <View style={styles.statusFooter}>
            <Text style={styles.footerLabel}>Next step</Text>
            <Text style={styles.footerValue}>Admin approval → Payment</Text>
          </View>
        </View>

        {/* What happens next */}
        <View style={styles.nextCard}>
          <Text style={styles.nextLabel}>What happens next</Text>

          <View style={styles.stepsList}>
            {whatHappensNext.map((text, index) => {
              const done = index === 0; // the first step is already done

              return (
                <View
                  key={text}
                  accessible
                  accessibilityLabel={
                    done ? `Done: ${text}` : `Step ${index + 1}: ${text}`
                  }
                  style={styles.stepRow}
                >
                  <View
                    style={[
                      styles.stepCircle,
                      done ? styles.stepCircleDone : styles.stepCircleTodo,
                    ]}
                  >
                    <Text
                      style={[
                        styles.stepCircleText,
                        { color: done ? colors.white : colors.textMuted },
                      ]}
                    >
                      {done ? '✓' : String(index + 1)}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.stepText,
                      { color: done ? colors.text : colors.textMuted },
                    ]}
                  >
                    {text}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.buttonWrapper}>
          <Button title="Back to Home" onPress={() => router.replace('/')} />
        </View>

        <Pressable
          onPress={() => router.push('/login')}
          accessibilityRole="button"
          accessibilityLabel="Create an account to track your application"
          style={styles.linkButton}
        >
          <Text style={styles.linkText}>
            Create an account to track your application →
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },

  // ----- Success circle -----
  successCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    shadowColor: colors.successShadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 10,
  },

  successGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 48,
  },
  title: {
    ...typography.successTitle,
    color: colors.text,
    textAlign: 'center',
  },

  body: {
    ...typography.successBody,
    color: colors.textMuted,
    textAlign: 'center',
    maxWidth: 280,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },

  // ----- Status card -----
  statusCard: {
    width: '100%',
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    marginBottom: spacing.xl,
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },

  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.base,
  },

  clockBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.amberBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusHeaderText: {
    flex: 1,
  },

  statusTitle: {
    ...typography.statusTitle,
    color: colors.text,
    textAlign: 'left',
  },

  statusSubtitle: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'left',
  },

  statusBody: {
    ...typography.noticeBody,
    color: colors.textBody,
    textAlign: 'left',
  },

  statusFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.base,
    paddingTop: spacing.base,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },

  footerLabel: {
    ...typography.small,
    color: colors.textMuted,
  },

  footerValue: {
    ...typography.label,
    color: colors.primary,
    flexShrink: 1,
    textAlign: 'right',
  },

  // ----- What happens next -----
  nextCard: {
    width: '100%',
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },

  nextLabel: {
    ...typography.nextStepsLabel,
    color: colors.textMuted,
    textAlign: 'left',
    marginBottom: spacing.md,
  },

  stepsList: {
    gap: 10,
  },

  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },

  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  stepCircleDone: {
    backgroundColor: colors.primary,
  },

  stepCircleTodo: {
    backgroundColor: colors.divider,
  },

  stepCircleText: {
    ...typography.stepCircle,
  },

  stepText: {
    ...typography.small,
    flex: 1,
    textAlign: 'left',
  },

  // ----- Actions -----
  buttonWrapper: {
    width: '100%',
    marginBottom: spacing.md,
  },

  linkButton: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },

  linkText: {
    ...typography.secondaryMedium,
    color: colors.textMuted,
    textAlign: 'center',
  },
});