import type { NavigationTab } from '../components/BottomNavigationBar';
import {
  CalendarIcon,
  HomeIcon,
  PersonIcon,
  TrophyIcon,
} from '../components/NavigationIcons';
import { unreadNotificationCount } from '../data/member';

// The four tabs, in order
export const memberTabs: NavigationTab[] = [
  {
    route: 'member-home',
    label: 'Home',
    renderIcon: (color, active) => <HomeIcon color={color} filled={active} />,
    badgeCount: unreadNotificationCount,
  },
  {
    route: 'member-events',
    label: 'Events',
    renderIcon: (color) => <CalendarIcon color={color} />,
  },
  {
    route: 'member-results',
    label: 'Results',
    renderIcon: (color) => <TrophyIcon color={color} />,
  },
  {
    route: 'member-profile',
    label: 'Profile',
    renderIcon: (color) => <PersonIcon color={color} />,
  },
];

// Screens behind a tab keep that tab lit (from Figma)
export const memberActiveTab: { [screen: string]: string } = {
  'member-notifications': 'member-home',
  'member-achievements': 'member-profile',
  'member-pbs': 'member-results',
  'member-stats': 'member-results',
  'member-club-results': 'member-results',
  'member-submit-result': 'member-results',
  'member-event-detail': 'member-events',
};