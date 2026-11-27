import { createContext, ReactNode, useContext, useState } from 'react';
import { ClubEvent, Rsvp, events as initialEvents } from '../data/events';

type NewEvent = Omit<ClubEvent, 'id' | 'attending' | 'rsvp'>;

type EventsContextValue = {
  events: ClubEvent[];
  setRsvp: (eventId: string, rsvp: Rsvp) => void;
  addEvent: (event: NewEvent) => void;
};

const EventsContext = createContext<EventsContextValue | undefined>(undefined);

// Holds the events so the Events list, Event Details, Home and Admin all stay in sync
export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<ClubEvent[]>(initialEvents);

  const setRsvp = (eventId: string, rsvp: Rsvp) => {
    setEvents((current) =>
      current.map((event) =>
        event.id === eventId ? { ...event, rsvp } : event
      )
    );
  };

  // Adds a new event, published by an admin
  const addEvent = (event: NewEvent) => {
    setEvents((current) => [
      { ...event, id: `e${Date.now()}`, attending: 0, rsvp: null },
      ...current,
    ]);
  };

  return (
    <EventsContext.Provider value={{ events, setRsvp, addEvent }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);

  if (!context) {
    throw new Error('useEvents must be used inside an EventsProvider');
  }

  return context;
}