// Mock data for the logged-in member. Later this comes from the API.
import { notifications } from './notifications';

export const currentMember = {
  firstName: 'Lifa',
  surname: 'Dlamini',
  region: 'Gauteng',
  membershipNumber: 'FAC-2021-0041',
  memberSince: '2021-03-15',
};

export const memberStats = {
  races: 14,
  verified: 12,
  tenKPersonalBest: '41:07',
  totalDistance: '487km',
  averagePace10K: '4:22/km',
};

export const unreadNotificationCount = notifications.filter(
  (notification) => !notification.read
).length;

export type MembershipStatus =
  | 'active'
  | 'expiring-soon'
  | 'expired'
  | 'pop-pending';

export const membershipStatusLabels: {
  [key in MembershipStatus]: { label: string; color: string; background: string; dot: string };
} = {
  active: { label: 'Active', color: '#2E7D32', background: '#E8F5E9', dot: '#66BB6A' },
  'expiring-soon': { label: 'Expiring Soon', color: '#F57F17', background: '#FFF8E1', dot: '#FFB300' },
  expired: { label: 'Expired', color: '#C62828', background: '#FFEBEE', dot: '#EF5350' },
  'pop-pending': { label: 'POP Pending', color: '#1565C0', background: '#E3F2FD', dot: '#42A5F5' },
};

export const memberMembership = {
  status: 'active' as MembershipStatus,
  year: 2026,
  validUntil: '2026-12-31',
  renewalYear: 2027,
  renewalAvailable: true,
  fee: 'R450.00',
};

export const membershipHistory = [
  { year: 2026, status: 'Active', date: 'Verified 14 Jan 2026' },
  { year: 2025, status: 'Expired', date: 'Verified 10 Jan 2025' },
  { year: 2024, status: 'Expired', date: 'Verified 8 Jan 2024' },
];

export const bankDetails = {
  accountName: 'Fat Cats Athletic Club',
  bank: 'First National Bank',
  accountNumber: '62xxxxxxxxx',
  branchCode: '250655',
};

// Must come AFTER memberMembership, since it uses memberMembership.renewalYear
export const membershipReference = `${currentMember.membershipNumber}-${memberMembership.renewalYear}`;

export const clubAnnouncement = {
  title: 'Club AGM – October 2026',
  body: 'The annual general meeting is scheduled for 15 October at Irene Country Club. All members encouraged to attend.',
  postedLabel: '5 days ago',
};