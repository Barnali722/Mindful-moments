import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/types.dart';
import '../data/initial_data.dart';

class OfficeDB {
  static const String _moodsKey = 'office_db_moods_v1';
  static const String _sessionsKey = 'office_db_sessions_v1';
  static const String _profileKey = 'office_db_profile_v1';
  static const String _prefsKey = 'office_db_prefs_v1';

  static Future<void> _simulateDelay([int ms = 250]) async {
    await Future.delayed(Duration(milliseconds: ms));
  }

  // Get Moods
  static Future<List<MoodEntry>> getMoods() async {
    await _simulateDelay(250);
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(_moodsKey);
    if (raw == null) {
      final jsonList = INITIAL_MOOD_ENTRIES.map((e) => e.toJson()).toList();
      await prefs.setString(_moodsKey, jsonEncode(jsonList));
      return List.from(INITIAL_MOOD_ENTRIES);
    }
    final List decoded = jsonDecode(raw);
    return decoded.map((e) => MoodEntry.fromJson(e)).toList();
  }

  // Add Mood
  static Future<MoodEntry> addMood({
    required MoodType mood,
    int? intensity,
    String? note,
    DateTime? timestamp,
  }) async {
    await _simulateDelay(350);
    final current = await getMoods();
    final newEntry = MoodEntry(
      id: 'entry-${DateTime.now().millisecondsSinceEpoch}',
      mood: mood,
      intensity: intensity,
      note: note,
      timestamp: timestamp ?? DateTime.now(),
    );
    final updated = [newEntry, ...current];
    final prefs = await SharedPreferences.getInstance();
    final jsonList = updated.map((e) => e.toJson()).toList();
    await prefs.setString(_moodsKey, jsonEncode(jsonList));
    return newEntry;
  }

  // Delete Mood
  static Future<void> deleteMood(String id) async {
    await _simulateDelay(200);
    final current = await getMoods();
    final updated = current.where((m) => m.id != id).toList();
    final prefs = await SharedPreferences.getInstance();
    final jsonList = updated.map((e) => e.toJson()).toList();
    await prefs.setString(_moodsKey, jsonEncode(jsonList));
  }

  // Get Completed Sessions
  static Future<List<CompletedSession>> getCompletedSessions() async {
    await _simulateDelay(200);
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(_sessionsKey);
    if (raw == null) return [];
    final List decoded = jsonDecode(raw);
    return decoded.map((e) => CompletedSession.fromJson(e)).toList();
  }

  // Log Completed Session
  static Future<CompletedSession> logSession(
    String activityId,
    String activityTitle,
    int durationMinutes,
  ) async {
    await _simulateDelay(300);
    final current = await getCompletedSessions();
    final session = CompletedSession(
      id: 'sess-${DateTime.now().millisecondsSinceEpoch}',
      activityId: activityId,
      activityTitle: activityTitle,
      timestamp: DateTime.now(),
      durationMinutes: durationMinutes,
    );
    final updated = [session, ...current];
    final prefs = await SharedPreferences.getInstance();
    final jsonList = updated.map((e) => e.toJson()).toList();
    await prefs.setString(_sessionsKey, jsonEncode(jsonList));
    return session;
  }

  // Get Profile
  static Future<UserProfile> getProfile() async {
    await _simulateDelay(150);
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(_profileKey);
    if (raw == null) {
      await prefs.setString(_profileKey, jsonEncode(INITIAL_USER_PROFILE.toJson()));
      return INITIAL_USER_PROFILE;
    }
    return UserProfile.fromJson(jsonDecode(raw));
  }

  // Update Profile
  static Future<UserProfile> updateProfile(UserProfile updated) async {
    await _simulateDelay(300);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_profileKey, jsonEncode(updated.toJson()));
    return updated;
  }

  // Get Preferences
  static Future<Preferences> getPreferences() async {
    await _simulateDelay(150);
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(_prefsKey);
    if (raw == null) {
      await prefs.setString(_prefsKey, jsonEncode(INITIAL_PREFERENCES.toJson()));
      return INITIAL_PREFERENCES;
    }
    return Preferences.fromJson(jsonDecode(raw));
  }

  // Update Preferences
  static Future<Preferences> updatePreferences(Preferences updated) async {
    await _simulateDelay(200);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_prefsKey, jsonEncode(updated.toJson()));
    return updated;
  }

  // Reset Database
  static Future<void> resetDatabase() async {
    await _simulateDelay(400);
    final prefs = await SharedPreferences.getInstance();
    final moodsJson = INITIAL_MOOD_ENTRIES.map((e) => e.toJson()).toList();
    await prefs.setString(_moodsKey, jsonEncode(moodsJson));
    await prefs.setString(_sessionsKey, jsonEncode([]));
    await prefs.setString(_profileKey, jsonEncode(INITIAL_USER_PROFILE.toJson()));
    await prefs.setString(_prefsKey, jsonEncode(INITIAL_PREFERENCES.toJson()));
  }
}
