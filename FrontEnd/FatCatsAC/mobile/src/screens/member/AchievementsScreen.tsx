import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import AchievementListCard from '../../components/AchievementListCard';
import CloseButton from '../../components/CloseButton';
import TabScreenHeader from '../../components/TabScreenHeader';
import { achievements } from '../../data/achievements';
import { colors, spacing, typography } from '../../theme';

export default function AchievementsScreen() {
  const router = useRouter();

  const unlocked = achievements.filter((a) => a.unlockedDate !== null);
  const locked = achievements.filter((a) => a.unlockedDate === null);
  const percent = Math.round((unlocked.length / achievements.length) * 100);

  const close = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/member-profile');
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <TabScreenHeader
        title="Achievements"
        subtitle={`${unlocked.length} of ${achievements.length} unlocked`}
        right={<CloseButton onPress={close} />}
      />

      {/* Progress bar */}
      <View
        style={styles.progress}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={`${percent}% complete`}
        accessibilityValue={{ min: 0, max: 100, now: percent }}
      >
        <View style={styles.track}>
          <LinearGradient
            colors={[colors.primary, colors.progressEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.fill, { width: `${percent}%` }]}
          />
        </View>
        <Text style={styles.percent}>{percent}% complete</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {unlocked.length > 0 && (
          <View>
            <Text style={styles.groupLabel}>Unlocked</Text>
            <View style={styles.group}>
              {unlocked.map((a) => (
                <AchievementListCard key={a.id} achievement={a} />
              ))}
            </View>
          </View>
        )}

        {locked.length > 0 && (
          <View>
            <Text style={styles.groupLabel}>Locked</Text>
            <View style={styles.group}>
              {locked.map((a) => (
                <AchievementListCard key={a.id} achievement={a} />
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  progress: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },

  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    borderRadius: 4,
  },

  percent: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },

  content: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
    gap: spacing.base,
  },

  groupLabel: {
    ...typography.groupLabel,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },

  group: {
    gap: spacing.sm,
  },
});