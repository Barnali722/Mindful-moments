export type TabType = 'mood' | 'refresh' | 'progress' | 'profile';

export type MoodType = 'joyful' | 'calm' | 'focused' | 'tired' | 'anxious';

export interface MoodConfig {
  id: MoodType;
  label: string;
  icon: string;
  bgColor: string; // Tailwind class
  textColor: string;
  ringColor: string;
  hexBg: string;
  description: string;
}

export interface MoodEntry {
  id: string;
  mood: MoodType;
  timestamp: string; // ISO String
  note?: string;
  intensity?: number; // 1-5
}

export interface RefreshActivity {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  icon: string;
  bgColor: string;
  textColor: string;
  iconColor: string;
  badgeBg?: string;
  bgImage?: string;
  colSpanDesktop: string;
  rowSpanDesktop?: string;
  type: 'breathing' | 'stretch' | 'observation' | 'neck' | 'posture' | 'eyes' | 'sips';
  guideSteps?: string[];
}

export interface CompletedSession {
  id: string;
  activityId: string;
  activityTitle: string;
  timestamp: string;
  durationMinutes: number;
}

export interface UserProfile {
  name: string;
  role: string;
  avatarUrl: string;
}

export interface Preferences {
  dailyReminder: boolean;
  reminderTime: string;
  soundEffects: boolean;
}
