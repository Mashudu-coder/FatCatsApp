import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';

type UploadProofBoxProps = {
  label: string;
  fileName: string | null; // null = nothing chosen yet
  onPress: () => void;
  required?: boolean;
  title?: string;
  hint?: string;
  error?: string;
};

// The dashed box for choosing a file. It turns crimson once a file is chosen.
export default function UploadProofBox({
  label,
  fileName,
  onPress,
  required = false,
  title = 'Upload screenshot or PDF',
  hint = 'JPG, PNG or PDF · Max 10MB',
  error,
}: UploadProofBoxProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {required ? <Text style={styles.required}> *</Text> : null}
      </Text>

      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={
          fileName
            ? `${label}: ${fileName}. Tap to change`
            : `${label}. ${title}`
        }
        style={[styles.box, fileName ? styles.boxFilled : styles.boxEmpty]}
      >
        {fileName ? (
          <>
            <Feather name="check" size={28} color={colors.primary} />
            <Text numberOfLines={1} style={styles.fileName}>
              {fileName}
            </Text>
            <Text style={styles.hint}>Tap to change</Text>
          </>
        ) : (
          <>
            <Feather name="upload" size={28} color={colors.textMuted} />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.hint}>{hint}</Text>
          </>
        )}
      </Pressable>

      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },

  label: {
    ...typography.fieldLabel,
    color: colors.textMuted,
  },

  required: {
    color: colors.primary,
  },

  box: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.base,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
  },

  boxEmpty: {
    borderColor: colors.checkboxBorder,
    backgroundColor: colors.white,
  },

  boxFilled: {
    borderColor: colors.primary,
    backgroundColor: colors.noticeBackground,
  },

  title: {
    ...typography.stepTitle,
    color: colors.text,
    marginTop: spacing.sm,
  },

  fileName: {
    ...typography.secondaryMedium,
    color: colors.primary,
    marginTop: spacing.sm,
  },

  hint: {
    ...typography.small,
    color: colors.textMuted,
  },

  error: {
    ...typography.small,
    color: colors.error,
  },
});