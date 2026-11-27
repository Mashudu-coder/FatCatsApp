import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../theme';
import Button from './Button';

type PlaceholderScreenProps = {
  title: string;
};

export default function PlaceholderScreen({ title }: PlaceholderScreenProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>This screen is coming soon.</Text>
      <View style={styles.buttonWrapper}>
        <Button
          title="Go back"
          variant="outline"
          onPress={() => router.back()}
        />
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
    ...typography.secondary,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  buttonWrapper: {
    width: '100%',
    marginTop: spacing.xl,
  },
});