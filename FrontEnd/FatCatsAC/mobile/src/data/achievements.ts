import { parseDate } from '../utils/date';

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string; // an emoji
  unlockedDate: string | null; // "YYYY-MM-DD", or null while still locked
};

// Mock data (from the Figma prototype). Later this comes from the API.
export const achievements: Achievement[] = [
  { id: 'a1', title: 'First Race', description: 'Completed your first verified race result', icon: '🏃', unlockedDate: '2021-04-10' },
  { id: 'a2', title: 'Speed Demon', description: 'Ran a sub-45 minute 10K', icon: '⚡', unlockedDate: '2023-08-12' },
  { id: 'a3', title: 'Half the Distance', description: 'Completed a verified half marathon', icon: '🥈', unlockedDate: '2022-05-22' },
  { id: 'a4', title: 'Marathon Finisher', description: 'Completed a full marathon', icon: '🏅', unlockedDate: '2022-10-01' },
  { id: 'a5', title: 'Ultra Warrior', description: 'Completed an ultra marathon', icon: '💪', unlockedDate: '2026-06-09' },
  { id: 'a6', title: 'New Personal Best', description: 'Set a new verified personal best', icon: '🏆', unlockedDate: '2026-08-30' },
  { id: 'a7', title: '10 Races', description: 'Completed 10 verified races', icon: '🔟', unlockedDate: '2024-11-03' },
  { id: 'a8', title: '25 Races', description: 'Completed 25 verified races', icon: '⭐', unlockedDate: null },
  { id: 'a9', title: 'Age Category Winner', description: 'Won your age category in a race', icon: '👑', unlockedDate: null },
  { id: 'a10', title: 'Club Record', description: 'Set a new club record', icon: '📋', unlockedDate: null },
];

// The most recently unlocked achievement
export function getLatestUnlockedAchievement() {
  return achievements
    .filter((achievement) => achievement.unlockedDate !== null)
    .sort(
      (a, b) =>
        parseDate(b.unlockedDate as string).getTime() -
        parseDate(a.unlockedDate as string).getTime()
    )[0];
}