import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Role, useAuth } from '../context/AuthContext';
import { colors, spacing, typography } from '../theme';
import Button from './Button';

// Friendly names for each role
const roleLabels: { [key in Role]: string } = {
  member: 'Member',
  admin: 'Admin',
  'super-admin': 'Super Admin',
};

type RoleHomePlaceholderProps = {
  title: string;
};

export default function RoleHomePlaceholder({
  title,
}: RoleHomePlaceholderProps) {
  const router = useRouter();
  const { role, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace('/'); // back to the Welcome screen
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>
        Logged in as: {role ? roleLabels[role] : 'Nobody'}
      </Text>
      <Text style={styles.note}>This screen is coming soon.</Text>

      <View style={styles.buttonWrapper}>
        <Button title="Log out" variant="outline" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
  },

  title: {
    ...typography.sectionHeading,
    color: colors.text,
  },

  subtitle: {
    ...typography.bodyMedium,
    color: colors.primary,
    marginTop: spacing.sm,
  },

  note: {
    ...typography.secondary,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },

  buttonWrapper: {
    width: '100%',
    marginTop: spacing.xl,
  },
});