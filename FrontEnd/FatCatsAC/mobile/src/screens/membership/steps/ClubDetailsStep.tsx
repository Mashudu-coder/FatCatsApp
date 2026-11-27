import { StyleSheet, Text, View } from 'react-native';
import Input from '../../../components/Input';
import SelectField from '../../../components/SelectField';
import { experienceOptions, regionOptions } from '../../../data/membership';
import { colors, radius, spacing, typography } from '../../../theme';
import type { ApplicationStepProps } from '../applicationForm';

export default function ClubDetailsStep({
  form,
  onChange,
}: ApplicationStepProps) {
  return (
    <View style={styles.container}>
      <SelectField
        label="Preferred Region"
        value={form.region}
        options={regionOptions}
        onChange={(region) => onChange({ region })}
      />

      <SelectField
        label="Running Experience"
        value={form.experience}
        options={experienceOptions}
        onChange={(experience) => onChange({ experience })}
      />

      <Input
        label="Previous Running Club (Optional)"
        placeholder="e.g. Wits Athletics Club"
        value={form.previousClub}
        onChangeText={(text) => onChange({ previousClub: text })}
        autoCapitalize="words"
      />

      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          Your region determines which Fat Cats branch you'll be associated
          with for events, time trials, and club results.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.base,
  },

  notice: {
    padding: spacing.base,
    borderRadius: radius.lg,
    backgroundColor: colors.noticeBackground,
    borderWidth: 1,
    borderColor: colors.noticeBorder,
  },

  noticeText: {
    ...typography.noticeBody,
    color: colors.primaryDark,
  },
});