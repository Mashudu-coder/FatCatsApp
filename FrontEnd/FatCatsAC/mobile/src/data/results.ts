import { parseDate } from '../utils/date';

export type ResultStatus = 'verified' | 'pending' | 'rejected';

export type RaceResult = {
  id: string;
  raceName: string;
  distance: string;
  date: string; // "YYYY-MM-DD"
  time: string;
  pace: string;
  position: number; // overall position (0 = not given)
  genderPosition?: number;
  ageCategoryPosition?: number;
  status: ResultStatus;
  rejectionReason?: string;
  proofName?: string;
};

// Mock data (from the Figma prototype). Later this comes from the API.
export const results: RaceResult[] = [
  {
    id: 'r1',
    raceName: 'Comrades Marathon 2026',
    distance: '89.9K',
    date: '2026-06-09',
    time: '9:12:44',
    pace: '6:08/km',
    position: 4821,
    genderPosition: 3102,
    ageCategoryPosition: 412,
    status: 'verified',
  },
  {
    id: 'r2',
    raceName: 'Two Oceans Half Marathon 2026',
    distance: '21.1K',
    date: '2026-04-12',
    time: '1:38:22',
    pace: '4:39/km',
    position: 1247,
    genderPosition: 876,
    ageCategoryPosition: 89,
    status: 'verified',
  },
  {
    id: 'r3',
    raceName: 'Wally Hayward 2025',
    distance: '42.2K',
    date: '2025-10-04',
    time: '3:44:18',
    pace: '5:19/km',
    position: 388,
    genderPosition: 289,
    ageCategoryPosition: 31,
    status: 'verified',
  },
  {
    id: 'r4',
    raceName: 'Rietvlei Time Trial',
    distance: '10K',
    date: '2026-08-30',
    time: '41:07',
    pace: '4:06/km',
    position: 4,
    genderPosition: 4,
    ageCategoryPosition: 1,
    status: 'verified',
  },
  {
    id: 'r5',
    raceName: 'Dischem 21K 2026',
    distance: '21.1K',
    date: '2026-07-19',
    time: '1:41:55',
    pace: '4:50/km',
    position: 892,
    genderPosition: 634,
    ageCategoryPosition: 67,
    status: 'pending',
  },
];

export type PersonalBest = {
  distance: string;
  time: string;
  date: string;
  race: string;
  isNew: boolean;
};

export const personalBests: PersonalBest[] = [
  { distance: '5K', time: '19:42', date: '2025-06-14', race: 'Irene Parkrun', isNew: false },
  { distance: '10K', time: '41:07', date: '2026-08-30', race: 'Rietvlei Time Trial', isNew: true },
  { distance: '21.1K', time: '1:38:22', date: '2026-04-12', race: 'Two Oceans Half Marathon', isNew: false },
  { distance: '42.2K', time: '3:44:18', date: '2025-10-04', race: 'Wally Hayward Marathon', isNew: false },
];

export const clubResults = {
  race: 'Comrades Marathon 2026',
  date: '2026-06-09',
  distances: ['89.9K (Up Run)'],
  results: [
    { name: 'Sipho Nkosi', time: '7:44:02', position: 1122, category: 'M40-44' },
    { name: 'Kagiso Sithole', time: '8:31:17', position: 2841, category: 'M30-34' },
    { name: 'Lifa Dlamini', time: '9:12:44', position: 4821, category: 'M30-34' },
    { name: 'Thandi Mokoena', time: '9:55:03', position: 7102, category: 'F35-39' },
    { name: 'Nomvula Khumalo', time: '10:22:51', position: 8934, category: 'F25-29' },
  ],
};

// The distances in the Submit Result dropdown
export const raceDistances = [
  '5K',
  '10K',
  '15K',
  '21.1K',
  '42.2K',
  '50K',
  '89.9K',
  'Other',
];

// Newest race first
export function sortByNewest(list: RaceResult[]) {
  return [...list].sort(
    (a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime()
  );
}

// The newest verified result. Only verified results count as official.
export function getRecentVerifiedResult(list: RaceResult[] = results) {
  return sortByNewest(list.filter((result) => result.status === 'verified'))[0];
}