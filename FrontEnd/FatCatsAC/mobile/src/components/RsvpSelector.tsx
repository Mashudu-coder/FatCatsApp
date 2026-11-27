import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Rsvp } from '../data/events';
import { colors, radius, spacing, typography } from '../theme';

type RsvpSelectorProps = {
  value: Rsvp | null;
  onChange: (rsvp: Rsvp) => void;
};

const options: { value: Rsvp; label: string; symbol: string }[] = [
  { value: 'going', label: 'Going', symbol: '✓' },
  { value: 'maybe', label: 'Maybe', symbol: '?' },
  { value: 'not-going', label: 'Not Going', symbol: '✕' },
];

// The three RSVP buttons. The chosen one is crimson.
export default function RsvpSelector({ value, onChange }: RsvpSelectorProps) {
  return (
    <View>
      <View accessibilityRole="radiogroup" style={styles.row}>
        {options.map((option) => {
          const selected = option.value === value;

          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={option.label}
              style={({ pressed }) => [
                styles.button,
                selected ? styles.selected : styles.idle,
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[
                  styles.text,
                  { color: selected ? colors.white : colors.textMuted },
                ]}
              >
                {option.symbol} {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {value ? (
        <Text style={styles.saved} accessibilityLiveRegion="polite">
          RSVP saved — you can update it anytime
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  button: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },

  selected: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  idle: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadowCard,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },

  pressed: {
    transform: [{ scale: 0.95 }],
  },

  text: {
    ...typography.secondarySemiBold,
  },

  saved: {
    ...typography.smallMedium,
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});