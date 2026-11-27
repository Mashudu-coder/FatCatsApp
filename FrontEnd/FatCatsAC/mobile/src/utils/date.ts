const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// Example: new Date(1998, 2, 14) -> "14 March 1998"
export function formatDate(date: Date): string {
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

const shortMonths = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

// The data files store dates as text like "2026-09-26".
// This turns that text into a real Date.
export function parseDate(text: string): Date {
  const [year, month, day] = text.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Example: 26 September 2026 -> "26 Sep 2026"
export function formatShortDate(date: Date): string {
  return `${date.getDate()} ${shortMonths[date.getMonth()]} ${date.getFullYear()}`;
}

// Example: 26 September 2026 -> "Sep"
export function shortMonth(date: Date): string {
  return shortMonths[date.getMonth()];
}

// The greeting in the Member Home header, based on the phone's clock
export function getGreeting(now: Date = new Date()): string {
  const hour = now.getHours();

  if (hour < 12) return 'Good morning,';
  if (hour < 18) return 'Good afternoon,';
  return 'Good evening,';
}


const weekdays = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

// Example: 1 November 2026 -> "Sunday, 1 November 2026"
export function formatLongDate(date: Date): string {
  return `${weekdays[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}


// Example: 26 September 2026 -> "2026-09-26"
export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}