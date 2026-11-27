import { Text } from 'react-native';
import type { NavigationTab } from '../components/BottomNavigationBar';

// Same idea as memberTabs.tsx, but with emoji icons (Figma draws this bar differently)
function EmojiIcon({ emoji, active }: { emoji: string; active: boolean }) {
  return <Text style={{ fontSize: 16, opacity: active ? 1 : 0.45 }}>{emoji}</Text>;
}

export const adminBaseTabs: NavigationTab[] = [
  {
    route: 'admin-dashboard',
    label: 'Home',
    renderIcon: (_color, active) => <EmojiIcon emoji="⊞" active={active} />,
  },
  {
    route: 'admin-events',
    label: 'Events',
    renderIcon: (_color, active) => <EmojiIcon emoji="📅" active={active} />,
  },
  {
    route: 'admin-results',
    label: 'Results',
    renderIcon: (_color, active) => <EmojiIcon emoji="✓" active={active} />,
  },
  {
    route: 'admin-members',
    label: 'Members',
    renderIcon: (_color, active) => <EmojiIcon emoji="👥" active={active} />,
  },
  {
    route: 'admin-membership',
    label: 'Membership',
    renderIcon: (_color, active) => <EmojiIcon emoji="🏷️" active={active} />,
  },
];

export const superAdminTab: NavigationTab = {
  route: 'admin-management',
  label: 'Admin Mgmt',
  renderIcon: (_color, active) => <EmojiIcon emoji="🔐" active={active} />,
};

// Screens behind a tab keep that tab lit (from Figma)
export const adminActiveTab: { [screen: string]: string } = {
  'admin-create-event': 'admin-events',
  'admin-review-result': 'admin-results',
  'admin-member-detail': 'admin-members',
  'admin-membership-app-detail': 'admin-membership',
  'admin-announcements': 'admin-dashboard',
  'admin-invite': 'admin-management',
  'admin-invite-sent': 'admin-management',
};