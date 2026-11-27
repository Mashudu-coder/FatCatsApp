import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Button from '../../components/Button';
import RunnerIcon from '../../components/RunnerIcon';
import ScreenHeader from '../../components/ScreenHeader';
import { colors, radius, spacing, typography } from '../../theme';

const details = [
  { label: 'Invited Email', value: 'lerato@example.co.za' },
  { label: 'Invited By', value: 'Sipho Nkosi (Super Admin)' },
  { label: 'Role', value: 'Admin' },
  { label: 'Club', value: 'Fat Cats Athletic Club' },
];

const permissions = [
  'Create and manage club events',
  'Verify member race results',
  'Review membership applications',
  'Manage member accounts',
];

export default function AcceptInvitationScreen() {
  const router = useRouter();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.logoBox}><RunnerIcon size={36} /></View>
          <Text style={styles.eyebrow}>Fat Cats Athletic Club</Text>
          <Text accessibilityRole="header" style={styles.title}>You're Invited!</Text>
          <Text style={styles.subtitle}>You've been invited to join as an Administrator</Text>
        </View>

        <View style={styles.body}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Invitation Details</Text>
            {details.map((d) => (
              <View key={d.label} style={styles.detailRow}>
                <Text style={styles.detailLabel}>{d.label}</Text>
                <Text style={[styles.detailValue, d.label === 'Role' && { color: colors.adminIcon }]}>{d.value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>As an Admin you can:</Text>
            {permissions.map((p) => (
              <Text key={p} style={styles.permission}>✓ {p}</Text>
            ))}
          </View>

          <Button title="Accept & Create Account" onPress={() => router.navigate('/admin-create-account')} />
          <Button title="Decline" variant="outline" onPress={() => router.replace('/')} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { alignItems: 'center', paddingTop: spacing.huge, paddingBottom: spacing.xxl, paddingHorizontal: spacing.lg, backgroundColor: colors.primary },
  logoBox: { width: 80, height: 80, borderRadius: radius.lg, backgroundColor: colors.glassIcon, borderWidth: 2, borderColor: colors.glassBorder, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  eyebrow: { ...typography.eyebrow, color: colors.whiteMuted },
  title: { ...typography.headerTitle, color: colors.white, marginTop: spacing.xs },
  subtitle: { ...typography.secondary, color: colors.whiteMuted, textAlign: 'center', marginTop: spacing.xs },
  body: { padding: spacing.lg, gap: spacing.base },
  card: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, gap: spacing.sm },
  cardTitle: { ...typography.stepTitle, color: colors.text, marginBottom: spacing.xs },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between' },
  detailLabel: { ...typography.small, color: colors.textMuted },
  detailValue: { ...typography.secondarySemiBold, color: colors.text },
  permission: { ...typography.secondary, color: colors.textBody },
});