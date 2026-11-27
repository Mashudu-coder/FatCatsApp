import type { ResultStatus } from '../data/results';
import StatusBadge from './StatusBadge';

const badges: {
  [key in ResultStatus]: { label: string; tone: 'success' | 'warning' | 'error' };
} = {
  verified: { label: 'Verified', tone: 'success' },
  pending: { label: 'Pending', tone: 'warning' },
  rejected: { label: 'Rejected', tone: 'error' },
};

// The colored label on a race result. The text says it, not only the color.
export default function VerificationBadge({ status }: { status: ResultStatus }) {
  const badge = badges[status];
  return <StatusBadge label={badge.label} tone={badge.tone} />;
}