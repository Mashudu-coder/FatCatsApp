import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Button from '../../components/Button';
import DateField from '../../components/DateField';
import Input from '../../components/Input';
import ScreenHeader from '../../components/ScreenHeader';
import SelectField from '../../components/SelectField';
import TextArea from '../../components/TextArea';
import { useEvents } from '../../context/EventsContext';
import { eventCategories, eventRegions } from '../../data/events';
import { colors, radius, spacing, typography } from '../../theme';
import { toIsoDate } from '../../utils/date';

type EventForm = {
  name: string;
  date: Date | null;
  time: string;
  location: string;
  category: string;
  region: string;
  description: string;
  instructions: string;
};

const emptyForm: EventForm = {
  name: '',
  date: null,
  time: '',
  location: '',
  category: '',
  region: '',
  description: '',
  instructions: '',
};

export default function CreateEventScreen() {
  const router = useRouter();
  const { addEvent } = useEvents();

  const [form, setForm] = useState<EventForm>(emptyForm);
  const [published, setPublished] = useState(false);

  const update = (changes: Partial<EventForm>) =>
    setForm((current) => ({ ...current, ...changes }));

  const canPublish = form.name.trim().length > 0 && form.date !== null;

  const handlePublish = () => {
    if (!canPublish || form.date === null) return;

    addEvent({
      name: form.name.trim(),
      category: form.category || 'Other',
      date: toIsoDate(form.date),
      time: form.time.trim() || '06:00',
      location: form.location.trim() || 'TBC',
      description: form.description.trim() || 'Details to follow.',
      region: form.region || 'All Regions',
      instructions: form.instructions.trim() || undefined,
    });

    setPublished(true);
  };

  if (published) {
    return (
      <View style={styles.successRoot}>
        <StatusBar style="dark" />

        <View style={styles.successIcon}>
          <Text style={styles.successEmoji}>📅</Text>
        </View>

        <Text accessibilityRole="header" style={styles.successTitle}>
          Event Published!
        </Text>
        <Text style={styles.successBody}>
          <Text style={styles.successBold}>{form.name || 'New Event'}</Text> has
          been published. Members will be notified.
        </Text>

        <View style={styles.successButton}>
          <Button title="Back to Events" onPress={() => router.replace('/admin-events')} />
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />

      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Create Event"
          subtitle="Publish to notify all members"
          onBack={() => router.replace('/admin-events')}
        />

        <View style={styles.form}>
          <Input
            label="Event Name"
            placeholder="e.g. Soweto Marathon 2027"
            value={form.name}
            onChangeText={(text) => update({ name: text })}
            autoCapitalize="words"
          />

          <View style={styles.twoColumns}>
            <View style={styles.column}>
              <DateField
                label="Date"
                value={form.date}
                onChange={(date) => update({ date })}
                startDate={new Date()}
              />
            </View>

            <View style={styles.column}>
              <Input
                label="Time"
                placeholder="06:00"
                value={form.time}
                onChangeText={(text) => update({ time: text })}
              />
            </View>
          </View>

          <Input
            label="Location / Venue"
            placeholder="e.g. Orlando Stadium, Soweto"
            value={form.location}
            onChangeText={(text) => update({ location: text })}
            autoCapitalize="words"
          />

          <View style={styles.twoColumns}>
            <View style={styles.column}>
              <SelectField
                label="Event Type"
                value={form.category}
                options={eventCategories}
                onChange={(category) => update({ category })}
              />
            </View>

            <View style={styles.column}>
              <SelectField
                label="Region"
                value={form.region}
                options={eventRegions}
                onChange={(region) => update({ region })}
              />
            </View>
          </View>

          <TextArea
            label="Description"
            placeholder="Brief description of the event…"
            value={form.description}
            onChangeText={(text) => update({ description: text })}
          />

          <TextArea
            label="Instructions"
            optional
            placeholder="Meeting point, kit requirements, logistics…"
            value={form.instructions}
            onChangeText={(text) => update({ instructions: text })}
            numberOfLines={2}
          />

          <View style={styles.actions}>
            <View style={styles.actionColumn}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => router.replace('/admin-events')}
              />
            </View>
            <View style={styles.actionColumn}>
              <Button title="Publish" onPress={handlePublish} disabled={!canPublish} />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  form: {
    padding: spacing.lg,
    gap: spacing.base,
  },

  twoColumns: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  column: {
    flex: 1,
  },

  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xs,
  },

  actionColumn: {
    flex: 1,
  },

  // ----- Success -----
  successRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    backgroundColor: colors.background,
  },

  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    shadowColor: colors.successShadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },

  successEmoji: {
    fontSize: 28,
  },

  successTitle: {
    ...typography.headerTitle,
    color: colors.text,
    marginBottom: spacing.sm,
  },

  successBody: {
    ...typography.secondary,
    lineHeight: 22,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },

  successBold: {
    ...typography.secondaryBold,
    color: colors.text,
  },

  successButton: {
    alignSelf: 'stretch',
  },
});