import { MoodEntry, CompletedSession, UserProfile, Preferences } from '../types';
import { INITIAL_MOOD_ENTRIES, INITIAL_USER_PROFILE, INITIAL_PREFERENCES } from '../data';

const MOODS_KEY = 'office_db_moods_v1';
const SESSIONS_KEY = 'office_db_sessions_v1';
const PROFILE_KEY = 'office_db_profile_v1';
const PREFS_KEY = 'office_db_prefs_v1';

// Office DB Service class providing asynchronous CRUD with simulated database latency & error boundary support
export class OfficeDB {
  private static simulateDelay(ms = 300): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private static shouldSimulateError(): boolean {
    // 0% by default, but allows explicit test toggling
    return false;
  }

  // Fetch all mood entries
  static async getMoods(): Promise<MoodEntry[]> {
    await this.simulateDelay(250);
    try {
      const raw = localStorage.getItem(MOODS_KEY);
      if (!raw) {
        localStorage.setItem(MOODS_KEY, JSON.stringify(INITIAL_MOOD_ENTRIES));
        return INITIAL_MOOD_ENTRIES;
      }
      return JSON.parse(raw);
    } catch (err) {
      console.error('OfficeDB error reading moods:', err);
      throw new Error('Failed to load mood entries from Office DB.');
    }
  }

  // Save new mood entry
  static async addMood(entry: Omit<MoodEntry, 'id' | 'timestamp'> & { timestamp?: string }): Promise<MoodEntry> {
    await this.simulateDelay(350);
    if (this.shouldSimulateError()) {
      throw new Error('Office DB transaction failed. Please retry.');
    }
    const current = await this.getMoods();
    const newEntry: MoodEntry = {
      id: `entry-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: entry.timestamp || new Date().toISOString(),
      mood: entry.mood,
      note: entry.note,
      intensity: entry.intensity,
    };

    const updated = [newEntry, ...current];
    localStorage.setItem(MOODS_KEY, JSON.stringify(updated));
    return newEntry;
  }

  // Delete mood entry
  static async deleteMood(id: string): Promise<void> {
    await this.simulateDelay(200);
    const current = await this.getMoods();
    const updated = current.filter((m) => m.id !== id);
    localStorage.setItem(MOODS_KEY, JSON.stringify(updated));
  }

  // Get completed refresh sessions
  static async getCompletedSessions(): Promise<CompletedSession[]> {
    await this.simulateDelay(200);
    try {
      const raw = localStorage.getItem(SESSIONS_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (err) {
      console.error('OfficeDB error reading sessions:', err);
      return [];
    }
  }

  // Log completed refresh session
  static async logSession(activityId: string, activityTitle: string, durationMinutes: number): Promise<CompletedSession> {
    await this.simulateDelay(300);
    const current = await this.getCompletedSessions();
    const session: CompletedSession = {
      id: `sess-${Date.now()}`,
      activityId,
      activityTitle,
      timestamp: new Date().toISOString(),
      durationMinutes,
    };
    const updated = [session, ...current];
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(updated));
    return session;
  }

  // Get User Profile
  static async getProfile(): Promise<UserProfile> {
    await this.simulateDelay(150);
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(INITIAL_USER_PROFILE));
        return INITIAL_USER_PROFILE;
      }
      return JSON.parse(raw);
    } catch (err) {
      return INITIAL_USER_PROFILE;
    }
  }

  // Save User Profile
  static async updateProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    await this.simulateDelay(300);
    const current = await this.getProfile();
    const updated = { ...current, ...profile };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
    return updated;
  }

  // Get Preferences
  static async getPreferences(): Promise<Preferences> {
    await this.simulateDelay(150);
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) {
        localStorage.setItem(PREFS_KEY, JSON.stringify(INITIAL_PREFERENCES));
        return INITIAL_PREFERENCES;
      }
      return JSON.parse(raw);
    } catch (err) {
      return INITIAL_PREFERENCES;
    }
  }

  // Save Preferences
  static async updatePreferences(prefs: Partial<Preferences>): Promise<Preferences> {
    await this.simulateDelay(200);
    const current = await this.getPreferences();
    const updated = { ...current, ...prefs };
    localStorage.setItem(PREFS_KEY, JSON.stringify(updated));
    return updated;
  }

  // Reset entire DB to initial state
  static async resetDatabase(): Promise<void> {
    await this.simulateDelay(400);
    localStorage.setItem(MOODS_KEY, JSON.stringify(INITIAL_MOOD_ENTRIES));
    localStorage.setItem(SESSIONS_KEY, JSON.stringify([]));
    localStorage.setItem(PROFILE_KEY, JSON.stringify(INITIAL_USER_PROFILE));
    localStorage.setItem(PREFS_KEY, JSON.stringify(INITIAL_PREFERENCES));
  }
}
