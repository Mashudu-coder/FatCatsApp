import type { Rsvp } from '../data/events';
import StatusBadge from './StatusBadge';

const rsvpBadges: {
  [key in Rsvp]: { label: string; tone: 'success' | 'warning' | 'error' };
} = {
  going: { label: 'Going ✓', tone: 'success' },
  maybe: { label: 'Maybe', tone: 'warning' },
  'not-going': { label: 'Not Going', tone: 'error' },
};

// The colored label showing the member's answer. The text says it, not only the color.
export default function RsvpBadge({ status }: { status: Rsvp }) {
  const badge = rsvpBadges[status];
  return <StatusBadge label={badge.label} tone={badge.tone} />;
}