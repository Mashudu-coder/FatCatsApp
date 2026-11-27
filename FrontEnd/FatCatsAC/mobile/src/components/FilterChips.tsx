import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '../theme';

type FilterChipsProps<T extends string> = {
  options: readonly T[];
  selected: T;
  onSelect: (option: T) => void;
  small?: boolean; // the smaller version used on the Results screen
};

// A row of round filter buttons. The selected one is crimson.
export default function FilterChips<T extends string>({
  options,
  selected,
  onSelect,
  small = false,
}: FilterChipsProps<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={[styles.row, small && styles.rowSmall]}
    >
      {options.map((option) => {
        const isSelected = option === selected;

        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            style={[styles.chip, isSelected ? styles.chipSelected : styles.chipIdle]}
          >
            <Text
              style={[
                small ? typography.label : typography.secondaryMedium,
                { color: isSelected ? colors.white : colors.textMuted },
              ]}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },

  row: {
    gap: spacing.sm,
    paddingHorizontal: spacing.base,
    paddingTop: spacing.base,
    paddingBottom: spacing.sm,
  },

  rowSmall: {
    paddingTop: spacing.md,
    paddingBottom: 0,
  },

  chip: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: 999,
  },

  chipSelected: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },

  chipIdle: {
    backgroundColor: colors.white,
    shadowColor: colors.shadowCard,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
});