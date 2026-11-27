import { StyleSheet, View } from 'react-native';
import DateField from '../../../components/DateField';
import Input from '../../../components/Input';
import SelectField from '../../../components/SelectField';
import { genderOptions } from '../../../data/membership';
import { spacing } from '../../../theme';
import type { ApplicationStepProps } from '../applicationForm';

export default function PersonalDetailsStep({
  form,
  onChange,
}: ApplicationStepProps) {
  return (
    <View style={styles.container}>
      {/* First name and surname share one row, half each */}
      <View style={styles.nameRow}>
        <View style={styles.half}>
          <Input
            label="First Name"
            placeholder="Ayanda"
            value={form.firstName}
            onChangeText={(text) => onChange({ firstName: text })}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.half}>
          <Input
            label="Surname"
            placeholder="Zulu"
            value={form.surname}
            onChangeText={(text) => onChange({ surname: text })}
            autoCapitalize="words"
          />
        </View>
      </View>

      <DateField
        label="Date of Birth"
        value={form.dateOfBirth}
        onChange={(date) => onChange({ dateOfBirth: date })}
      />

      <SelectField
        label="Gender"
        value={form.gender}
        options={genderOptions}
        onChange={(gender) => onChange({ gender })}
      />

      <Input
        label="Email Address"
        placeholder="ayanda@email.co.za"
        value={form.email}
        onChangeText={(text) => onChange({ email: text })}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <Input
        label="Phone Number"
        placeholder="076 221 4455"
        value={form.phone}
        onChangeText={(text) => onChange({ phone: text })}
        keyboardType="phone-pad"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.base,
  },

  nameRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  half: {
    flex: 1,
  },
});