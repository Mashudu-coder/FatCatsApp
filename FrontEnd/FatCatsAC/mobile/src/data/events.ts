import { parseDate } from '../utils/date';

export type Rsvp = 'going' | 'maybe' | 'not-going';


// Used by Create Event and the Events filters
export const eventCategories = [
  'Marathon',
  '21.1K Half Marathon',
  '10K',
  '5K',
  'Ultra Marathon',
  'Time Trial',
  'Training',
  'Other',
];

export const eventRegions = ['Gauteng', 'Limpopo', 'Western Cape', 'All Regions'];
export type ClubEvent = {
  id: string;
  name: string;
  category: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  location: string;
  description: string;
  attending: number;
  rsvp: Rsvp | null; // null = the member has not answered yet
  region: string;
  instructions?: string;
};

// Mock data (from the Figma prototype). Later this comes from the API.
export const events: ClubEvent[] = [
  {
    id: 'e1',
    name: 'Soweto Marathon 2026',
    category: 'Marathon',
    date: '2026-11-01',
    time: '06:00',
    location: 'Orlando Stadium, Soweto',
    description:
      "One of Africa's biggest marathons through the vibrant streets of Soweto. Fat Cats AC will have a full contingent running all distances.",
    attending: 34,
    rsvp: 'going',
    region: 'Gauteng',
    instructions:
      'Meet at the Fat Cats tent 30 minutes before gun time. Club vest mandatory. Water bottles available at the tent.',
  },
  {
    id: 'e2',
    name: 'Wally Hayward Marathon',
    category: 'Marathon',
    date: '2026-10-03',
    time: '05:30',
    location: 'Pretoria Athletics Club, Pretoria',
    description:
      'A challenging but scenic marathon through the Pretoria hills. Great PB opportunity on a fast course.',
    attending: 18,
    rsvp: null,
    region: 'Gauteng',
    instructions:
      'Parking available at the venue from 04:00. Club kit required for official club photos.',
  },
  {
    id: 'e3',
    name: 'Time Trial – Rietvlei',
    category: '10K Time Trial',
    date: '2026-09-26',
    time: '06:30',
    location: 'Rietvlei Nature Reserve, Pretoria',
    description:
      'Monthly club time trial at Rietvlei. Flat and fast course ideal for testing your current fitness.',
    attending: 22,
    rsvp: 'going',
    region: 'Gauteng',
  },
  {
    id: 'e4',
    name: 'Cape Town Marathon',
    category: 'Marathon',
    date: '2026-09-20',
    time: '07:00',
    location: 'Grand Parade, Cape Town',
    description:
      'World Athletics Label race through the Mother City. A bucket list marathon for every South African runner.',
    attending: 11,
    rsvp: 'maybe',
    region: 'Western Cape',
  },
  {
    id: 'e5',
    name: 'Weekly Track Session',
    category: 'Training',
    date: '2026-09-23',
    time: '18:00',
    location: 'Irene Athletics Track, Centurion',
    description:
      'Speed work session coached by Sipho Nkosi. Intervals and tempo runs. All fitness levels welcome.',
    attending: 15,
    rsvp: null,
    region: 'Gauteng',
  },
  {
    id: 'e6',
    name: 'Two Oceans Ultra 2026',
    category: 'Ultra Marathon',
    date: '2027-04-11',
    time: '06:00',
    location: 'UCT Upper Campus, Cape Town',
    description:
      "The world's most beautiful marathon — 56km through the Cape Peninsula. Qualifying times apply.",
    attending: 7,
    rsvp: null,
    region: 'Western Cape',
  },
];

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const byDate = (a: ClubEvent, b: ClubEvent) =>
  parseDate(a.date).getTime() - parseDate(b.date).getTime();

// The soonest event the member is going to, from today onwards.
// Returns undefined when there is none.
export function getNextGoingEvent(list: ClubEvent[], now: Date = new Date()) {
  const today = startOfDay(now);

  return list
    .filter((event) => event.rsvp === 'going' && parseDate(event.date) >= today)
    .sort(byDate)[0];
}

// The four filter chips on the Events screen
export type EventFilter = 'All' | 'This Week' | 'Upcoming' | 'Past';

export const eventFilters: EventFilter[] = [
  'All',
  'This Week',
  'Upcoming',
  'Past',
];

export function filterEvents(
  list: ClubEvent[],
  filter: EventFilter,
  now: Date = new Date()
) {
  const today = startOfDay(now);
  const weekEnd = new Date(today);
  weekEnd.setDate(today.getDate() + 7);

  const matching = list.filter((event) => {
    const date = parseDate(event.date);
    if (filter === 'This Week') return date >= today && date <= weekEnd;
    if (filter === 'Upcoming') return date > weekEnd;
    if (filter === 'Past') return date < today;
    return true;
  });

  // Past events: newest first. Everything else: soonest first.
  return filter === 'Past'
    ? matching.sort((a, b) => byDate(b, a))
    : matching.sort(byDate);
}