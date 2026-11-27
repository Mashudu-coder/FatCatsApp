import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import TextArea from '../../components/TextArea';
import Input from '../../components/Input';
import { announcements as initial } from '../../data/admin';
import { colors, radius, spacing, typography } from '../../theme';
import { formatShortDate, parseDate } from '../../utils/date';

export default function AdminAnnouncementsScreen() {
  const insets = useSafeAreaInsets();
  const [announcements, setAnnouncements] = useState(initial);
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const send = () => {
    if (!title || !body) return;
    setAnnouncements((a) => [
      { id: `an${Date.now()}`, title, body, date: new Date().toISOString().split('T')[0], sent: true },
      ...a,
    ]);
    setTitle('');
    setBody('');
    setShowNew(false);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[styles.header, { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) }]}
      >
        <View>
          <Text accessibilityRole="header" style={styles.title}>Announcements</Text>
          <Text style={styles.subtitle}>Post club-wide updates</Text>
        </View>
        <Pressable onPress={() => setShowNew(!showNew)} style={styles.newButton}>
          <Feather name="plus" size={16} color={colors.white} />
          <Text style={styles.newButtonText}>New</Text>
        </Pressable>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {showNew && (
          <View style={styles.newCard}>
            <Text style={styles.newTitle}>New Announcement</Text>
            <View style={styles.field}>
              <Input label="" placeholder="Announcement title…" value={title} onChangeText={setTitle} />
            </View>
            <View style={styles.field}>
              <TextArea label="" placeholder="Write your message to all members…" value={body} onChangeText={setBody} />
            </View>
            <View style={styles.actions}>
              <View style={styles.actionColumn}>
                <Button title="Cancel" variant="outline" onPress={() => setShowNew(false)} />
              </View>
              <View style={styles.actionColumn}>
                <Button title="Send to All Members" onPress={send} disabled={!title || !body} />
              </View>
            </View>
          </View>
        )}

        {announcements.map((a) => (
          <View key={a.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{a.title}</Text>
                <Text style={styles.cardBody}>{a.body}</Text>
                <Text style={styles.cardDate}>{formatShortDate(parseDate(a.date))}</Text>
              </View>
              {a.sent && <StatusBadge label="Sent" tone="success" />}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  title: { ...typography.tabTitle, color: colors.white },
  subtitle: { ...typography.secondary, color: colors.whiteMuted, marginTop: 2 },
  newButton: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.base, paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.statTileFill, marginTop: spacing.xs },
  newButtonText: { ...typography.secondarySemiBold, color: colors.white },
  list: { padding: spacing.base, gap: spacing.md },
  newCard: { padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.adminBorder, gap: spacing.md },
  newTitle: { ...typography.stepTitle, color: colors.primary },
  field: { marginBottom: 0 },
  actions: { flexDirection: 'row', gap: spacing.sm },
  actionColumn: { flex: 1 },
  card: { padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  cardText: { flex: 1 },
  cardTitle: { ...typography.stepTitle, color: colors.text },
  cardBody: { ...typography.small, color: colors.textBody, marginTop: 4 },
  cardDate: { ...typography.small, color: colors.textMuted, marginTop: spacing.sm },
});