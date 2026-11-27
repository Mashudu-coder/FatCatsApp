import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import EmptyState from '../../components/EmptyState';
import EventListCard from '../../components/EventListCard';
import FilterChips from '../../components/FilterChips';
import TabScreenHeader from '../../components/TabScreenHeader';
import { useEvents } from '../../context/EventsContext';
import { eventFilters, filterEvents } from '../../data/events';
import type { EventFilter } from '../../data/events';
import { colors, spacing } from '../../theme';

export default function EventsScreen() {
  const router = useRouter();
  const { events } = useEvents();
  const [filter, setFilter] = useState<EventFilter>('All');

  const visibleEvents = filterEvents(events, filter);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <TabScreenHeader title="Events" subtitle={`${events.length} events listed`} />

      <FilterChips options={eventFilters} selected={filter} onSelect={setFilter} />

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {visibleEvents.length === 0 ? (
          <EmptyState emoji="📅" message="No events in this period" />
        ) : (
          visibleEvents.map((event) => (
            <EventListCard
              key={event.id}
              event={event}
              onPress={() =>
                router.navigate({
                  pathname: '/member-event-detail',
                  params: { id: event.id },
                })
              }
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  list: {
    flex: 1,
  },

  listContent: {
    flexGrow: 1,
    gap: spacing.md,
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
  },
});