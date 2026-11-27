export type NotificationType =
  | 'event'
  | 'result'
  | 'achievement'
  | 'announcement'
  | 'membership';

export type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string; // shown as text, e.g. "2 hours ago"
  read: boolean;
};

// Mock data (from the Figma prototype). Later this comes from the API.
export const notifications: AppNotification[] = [
  {
    id: 'n1',
    type: 'result',
    title: 'Result Verified ✓',
    message:
      'Your Two Oceans Half Marathon result has been verified and added to your official stats.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 'n2',
    type: 'event',
    title: 'New Event: Soweto Marathon',
    message:
      'Registration is now open for the Soweto Marathon 2026. RSVP to secure your spot in the club tent.',
    time: '1 day ago',
    read: false,
  },
  {
    id: 'n3',
    type: 'achievement',
    title: 'New Personal Best! 🏆',
    message:
      'You set a new 10K PB of 41:07 at the Rietvlei Time Trial. Amazing run!',
    time: '3 days ago',
    read: true,
  },
  {
    id: 'n4',
    type: 'announcement',
    title: 'Club Announcement',
    message:
      'Club AGM scheduled for 15 October 2026 at Irene Country Club. All members encouraged to attend.',
    time: '5 days ago',
    read: true,
  },
  {
    id: 'n5',
    type: 'event',
    title: 'Reminder: Time Trial Tomorrow',
    message:
      "The Rietvlei Time Trial is tomorrow at 06:30. Don't forget your club vest!",
    time: '1 week ago',
    read: true,
  },
];