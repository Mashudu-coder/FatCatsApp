import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Button from '../../components/Button';
import InfoRow from '../../components/InfoRow';
import { colors, radius, spacing, typography } from '../../theme';

const rows = [
  { label: 'Name', value: 'Lerato Dlamini' },
  { label: 'Role', value: 'Admin' },
  { label: 'Club', value: 'Fat Cats Athletic Club' },
];

export default function AdminAccountActivatedScreen() {
  const router = useRouter();
  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.icon}><Text style={styles.iconText}>✓</Text></View>
      <Text accessibilityRole="header" style={styles.title}>Welcome to Fat Cats Administration!</Text>
      <Text style={styles.body}>Your admin account has been activated. You now have access to the Fat Cats AC admin portal.</Text>
      <View style={styles.card}>
        {rows.map((r, i) => <InfoRow key={r.label} {...r} divider={i < rows.length - 1} />)}
      </View>
      <View style={styles.fullWidth}>
        <Button title="Go to Admin Dashboard" onPress={() => router.replace('/admin-dashboard')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xxl, backgroundColor: colors.background },
  icon: { width: 96, height: 96, borderRadius: 28, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg },
  iconText: { fontSize: 40, color: colors.white },
  title: { ...typography.headerTitle, color: colors.text, textAlign: 'center', marginBottom: spacing.sm },
  body: { ...typography.secondary, color: colors.textMuted, textAlign: 'center', marginBottom: spacing.lg },
  card: { width: '100%', borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.lg, overflow: 'hidden' },
  fullWidth: { alignSelf: 'stretch' },
});