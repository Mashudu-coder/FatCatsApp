import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type StepIndicatorProps = {
  currentStep: number; // 0 = first step, 1 = second, 2 = third
  totalSteps: number;
};

export default function StepIndicator({
  currentStep,
  totalSteps,
}: StepIndicatorProps) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Step ${currentStep + 1} of ${totalSteps}`}
    >
      <View style={styles.bars}>
        {Array.from({ length: totalSteps }, (_, index) => (
          <View
            key={index}
            style={[styles.bar, index <= currentStep && styles.barActive]}
          />
        ))}
      </View>

      <Text style={styles.label}>
        Step {currentStep + 1} of {totalSteps}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bars: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  bar: {
    flex: 1,
    height: 4,
    borderRadius: 999,
    backgroundColor: colors.glassBorder, // faded white = not reached yet
  },

  barActive: {
    backgroundColor: colors.white, // white = current or completed
  },

  label: {
    ...typography.small,
    color: colors.whiteFaint,
    marginTop: 6,
  },
});