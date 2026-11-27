import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import CloseButton from '../../components/CloseButton';
import NotificationCard from '../../components/NotificationCard';
import TabScreenHeader from '../../components/TabScreenHeader';
import { notifications } from '../../data/notifications';
import { colors, spacing, typography } from '../../theme';

export default function NotificationsScreen() {
  const router = useRouter();

  const unread = notifications.filter((n) => !n.read);
  const earlier = notifications.filter((n) => n.read);

  const close = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/member-home');
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <TabScreenHeader
        title="Notifications"
        subtitle={unread.length > 0 ? `${unread.length} unread` : undefined}
        right={<CloseButton onPress={close} />}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {unread.length > 0 && (
          <View>
            <Text style={styles.groupLabel}>New</Text>
            <View style={styles.group}>
              {unread.map((n) => (
                <NotificationCard key={n.id} notification={n} />
              ))}
            </View>
          </View>
        )}

        {earlier.length > 0 && (
          <View>
            <Text style={styles.groupLabel}>Earlier</Text>
            <View style={styles.group}>
              {earlier.map((n) => (
                <NotificationCard key={n.id} notification={n} />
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

  content: {
    padding: spacing.base,
    gap: spacing.base,
  },

  groupLabel: {
    ...typography.groupLabel,
    color: colors.textMuted,
    marginBottom: spacing.sm,
    paddingHorizontal: 2,
  },

  group: {
    gap: spacing.sm,
  },
});