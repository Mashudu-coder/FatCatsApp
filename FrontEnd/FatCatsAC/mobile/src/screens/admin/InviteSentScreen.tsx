import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Button from '../../components/Button';
import InfoRow from '../../components/InfoRow';
import { colors, radius, spacing, typography } from '../../theme';

export default function InviteSentScreen() {
  const router = useRouter();
  const { name, email } = useLocalSearchParams<{ name?: string; email?: string }>();

  const rows = [
    { label: 'Name', value: name ?? '—' },
    { label: 'Email', value: email ?? '—' },
    { label: 'Role', value: 'Admin' },
    { label: 'Status', value: 'Invitation Pending' },
  ];

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.icon}>
        <Text style={styles.iconText}>✓</Text>
      </View>
      <Text accessibilityRole="header" style={styles.title}>Invitation Sent Successfully</Text>
      <Text style={styles.body}>An invitation to become a Fat Cats administrator has been sent.</Text>

      <View style={styles.card}>
        {rows.map((r, i) => <InfoRow key={r.label} {...r} divider={i < rows.length - 1} />)}
      </View>

      <View style={styles.fullWidth}>
        <Button title="View Pending Invitations" onPress={() => router.replace('/admin-management')} />
      </View>
      <View style={[styles.fullWidth, { marginTop: spacing.sm }]}>
        <Button title="Done" variant="outline" onPress={() => router.replace('/admin-dashboard')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xxl, backgroundColor: colors.background },
  icon: { width: 80, height: 80, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg },
  iconText: { fontSize: 32, color: colors.white },
  title: { ...typography.headerTitle, color: colors.text, textAlign: 'center', marginBottom: spacing.sm },
  body: { ...typography.secondary, color: colors.textMuted, textAlign: 'center', marginBottom: spacing.lg },
  card: { width: '100%', borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.lg, overflow: 'hidden' },
  fullWidth: { alignSelf: 'stretch' },
});