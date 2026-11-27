import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AdminEventCard from '../../components/AdminEventCard';
import { useEvents } from '../../context/EventsContext';
import { colors, radius, spacing, typography } from '../../theme';

export default function AdminEventsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { events } = useEvents();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[
          styles.header,
          { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) },
        ]}
      >
        <View>
          <Text accessibilityRole="header" style={styles.title}>
            Events
          </Text>
          <Text style={styles.subtitle}>{events.length} events</Text>
        </View>

        <Pressable
          onPress={() => router.navigate('/admin-create-event')}
          accessibilityRole="button"
          accessibilityLabel="New event"
          style={({ pressed }) => [styles.newButton, pressed && styles.pressed]}
        >
          <Feather name="plus" size={16} color={colors.white} />
          <Text style={styles.newButtonText}>New</Text>
        </Pressable>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {events.map((event) => (
          <AdminEventCard key={event.id} event={event} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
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

  newButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.statTileFill,
    marginTop: spacing.xs,
  },

  pressed: {
    opacity: 0.7,
  },

  newButtonText: {
    ...typography.secondarySemiBold,
    color: colors.white,
  },

  list: {
    padding: spacing.base,
    gap: spacing.md,
  },
});