import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import RunnerIcon from '../../components/RunnerIcon';
import { applicationSteps, membershipSettings } from '../../data/membership';
import { colors, radius, spacing, typography } from '../../theme';

export default function MembershipIntroScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { applicationYear, applicationsOpen } = membershipSettings;

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
      >
        {/* HEADER */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 0.7, y: 1 }}
          style={[
            styles.header,
            { paddingTop: Math.max(spacing.huge, insets.top + spacing.base) },
          ]}
        >
          <Pressable
            onPress={goBack}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={20} color={colors.whiteMuted} />
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          <View style={styles.headerContent}>
            <View style={styles.logoContainer}>
              <RunnerIcon size={36} />
            </View>

            <View style={styles.headerText}>
              <Text style={styles.eyebrow}>Fat Cats Athletic Club</Text>
              <Text accessibilityRole="header" style={styles.title}>
                Join Fat Cats AC
              </Text>
              <Text style={styles.subtitle}>
                {applicationYear} Membership Applications
              </Text>
            </View>
          </View>

          {/* Status pill: green when open, muted when closed.
              The text is also there, so color is not the only signal. */}
          <View
            style={[
              styles.pill,
              applicationsOpen ? styles.pillOpen : styles.pillClosed,
            ]}
          >
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: applicationsOpen
                    ? colors.statusOpen
                    : colors.statusClosed,
                },
              ]}
            />
            <Text
              style={[
                styles.pillText,
                {
                  color: applicationsOpen
                    ? colors.statusOpen
                    : colors.statusClosed,
                },
              ]}
            >
              {applicationsOpen ? 'Applications Open' : 'Applications Closed'}
            </Text>
          </View>
        </LinearGradient>

        {/* BODY */}
        <View
          style={[styles.body, { paddingBottom: spacing.xl + insets.bottom }]}
        >
          <View style={styles.card}>
            {applicationsOpen ? (
              <>
                <Text style={styles.introText}>
                  Complete your membership application and submit it for
                  review by the Fat Cats administration team.
                </Text>

                <View style={styles.stepsList}>
                  {applicationSteps.map((step) => (
                    <View key={step.id} style={styles.stepRow}>
                      <View
                        style={styles.stepIconBox}
                        accessibilityElementsHidden
                        importantForAccessibility="no-hide-descendants"
                      >
                        <Text style={styles.emoji}>{step.emoji}</Text>
                      </View>

                      <View style={styles.stepText}>
                        <Text style={styles.stepTitle}>{step.title}</Text>
                        <Text style={styles.stepSubtitle}>{step.subtitle}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </>
            ) : (
              <View style={styles.closedContent}>
                <Text style={styles.closedEmoji}>🔒</Text>
                <Text style={styles.closedTitle}>Applications Closed</Text>
                <Text style={styles.closedBody}>
                  Membership applications are currently closed. Please check
                  back when applications reopen.
                </Text>
              </View>
            )}
          </View>

          {/* No in-app payments notice */}
          <View style={styles.notice}>
            <Feather
              name="lock"
              size={18}
              color={colors.primary}
              style={styles.noticeIcon}
            />
            <View style={styles.noticeText}>
              <Text style={styles.noticeTitle}>No in-app payments</Text>
              <Text style={styles.noticeBody}>
                Membership fees are paid directly into the Fat Cats bank
                account using your banking app. You'll submit proof of
                payment through the app.
              </Text>
            </View>
          </View>

          <Button
            title={
              applicationsOpen
                ? 'Apply for Membership'
                : 'Applications Currently Closed'
            }
            disabled={!applicationsOpen}
            onPress={() => router.push('/membership-apply')}
          />

          <Pressable
            onPress={() => router.push('/login')}
            accessibilityRole="button"
            accessibilityLabel="Already a member? Sign In"
            style={styles.signInRow}
          >
            <Text style={styles.signInText}>
              Already a member?{' '}
              <Text style={styles.signInAccent}>Sign In</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // ----- Header -----
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },

  backText: {
    ...typography.secondary,
    color: colors.whiteMuted,
  },

  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },

  logoContainer: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: colors.glassFill,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerText: {
    flex: 1,
    gap: 2,
  },

  eyebrow: {
    ...typography.eyebrow,
    color: colors.whiteMuted,
  },

  title: {
    ...typography.headerTitle,
    color: colors.white,
  },

  subtitle: {
    ...typography.secondary,
    color: colors.whiteSoft,
  },

  // ----- Status pill -----
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.base,
    borderRadius: 999, // fully rounded pill
    borderWidth: 1,
  },

  pillOpen: {
    backgroundColor: colors.statusOpenFill,
    borderColor: colors.statusOpenBorder,
  },

  pillClosed: {
    backgroundColor: colors.statusClosedFill,
    borderColor: colors.statusClosedBorder,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  pillText: {
    ...typography.secondarySemiBold,
  },

  // ----- Body -----
  body: {
    padding: spacing.lg,
    gap: spacing.lg,
  },

  card: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },

  introText: {
    ...typography.tagline,
    color: colors.textBody,
  },

  stepsList: {
    gap: spacing.md,
    marginTop: spacing.base,
  },

  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },

  stepIconBox: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.noticeBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emoji: {
    fontSize: 18,
    lineHeight: 24,
  },

  stepText: {
    flex: 1,
  },

  stepTitle: {
    ...typography.stepTitle,
    color: colors.text,
  },

  stepSubtitle: {
    ...typography.small,
    color: colors.textMuted,
  },

  // ----- Closed state -----
  closedContent: {
    alignItems: 'center',
    paddingVertical: spacing.base,
  },

  closedEmoji: {
    fontSize: 40,
    lineHeight: 48,
  },

  closedTitle: {
    ...typography.closedTitle,
    color: colors.text,
    marginTop: spacing.md,
  },

  closedBody: {
    ...typography.secondary,
    lineHeight: 22,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },

  // ----- Notice -----
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.noticeBackground,
    borderWidth: 1,
    borderColor: colors.noticeBorder,
  },

  noticeIcon: {
    marginTop: 2,
  },

  noticeText: {
    flex: 1,
    gap: 2,
  },

  noticeTitle: {
    ...typography.noticeTitle,
    color: colors.primary,
  },

  noticeBody: {
    ...typography.noticeBody,
    color: colors.primaryDark,
  },

  // ----- Sign in link -----
  signInRow: {
    alignItems: 'center',
  },

  signInText: {
    ...typography.secondary,
    color: colors.textMuted,
    textAlign: 'center',
  },

  signInAccent: {
    ...typography.secondarySemiBold,
    color: colors.primary,
  },
});