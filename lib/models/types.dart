import 'package:flutter/material.dart';

enum TabType { mood, refresh, progress, profile }

enum MoodType { joyful, calm, focused, tired, anxious }

extension MoodTypeExtension on MoodType {
  String get nameString {
    switch (this) {
      case MoodType.joyful:
        return 'joyful';
      case MoodType.calm:
        return 'calm';
      case MoodType.focused:
        return 'focused';
      case MoodType.tired:
        return 'tired';
      case MoodType.anxious:
        return 'anxious';
    }
  }

  static MoodType fromString(String val) {
    switch (val.toLowerCase()) {
      case 'joyful':
        return MoodType.joyful;
      case 'calm':
        return MoodType.calm;
      case 'focused':
        return MoodType.focused;
      case 'tired':
        return MoodType.tired;
      case 'anxious':
        return MoodType.anxious;
      default:
        return MoodType.calm;
    }
  }
}

class MoodConfig {
  final MoodType id;
  final String label;
  final IconData icon;
  final Color bgColor;
  final Color textColor;
  final Color ringColor;
  final Color hexBg;
  final String description;

  const MoodConfig({
    required this.id,
    required this.label,
    required this.icon,
    required this.bgColor,
    required this.textColor,
    required this.ringColor,
    required this.hexBg,
    required this.description,
  });
}

class MoodEntry {
  final String id;
  final MoodType mood;
  final DateTime timestamp;
  final String? note;
  final int? intensity; // 1-5

  MoodEntry({
    required this.id,
    required this.mood,
    required this.timestamp,
    this.note,
    this.intensity,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'mood': mood.nameString,
        'timestamp': timestamp.toIso8601String(),
        'note': note,
        'intensity': intensity,
      };

  factory MoodEntry.fromJson(Map<String, dynamic> json) => MoodEntry(
        id: json['id'] as String,
        mood: MoodTypeExtension.fromString(json['mood'] as String),
        timestamp: DateTime.parse(json['timestamp'] as String),
        note: json['note'] as String?,
        intensity: json['intensity'] as int?,
      );
}

class RefreshActivity {
  final String id;
  final String title;
  final String subtitle;
  final int durationMinutes;
  final IconData icon;
  final Color bgColor;
  final Color textColor;
  final Color iconColor;
  final Color? badgeBg;
  final String? bgImage;
  final String type; // breathing, stretch, observation, neck, posture, eyes, sips
  final List<String>? guideSteps;

  const RefreshActivity({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.durationMinutes,
    required this.icon,
    required this.bgColor,
    required this.textColor,
    required this.iconColor,
    this.badgeBg,
    this.bgImage,
    required this.type,
    this.guideSteps,
  });
}

class CompletedSession {
  final String id;
  final String activityId;
  final String activityTitle;
  final DateTime timestamp;
  final int durationMinutes;

  CompletedSession({
    required this.id,
    required this.activityId,
    required this.activityTitle,
    required this.timestamp,
    required this.durationMinutes,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'activityId': activityId,
        'activityTitle': activityTitle,
        'timestamp': timestamp.toIso8601String(),
        'durationMinutes': durationMinutes,
      };

  factory CompletedSession.fromJson(Map<String, dynamic> json) => CompletedSession(
        id: json['id'] as String,
        activityId: json['activityId'] as String,
        activityTitle: json['activityTitle'] as String,
        timestamp: DateTime.parse(json['timestamp'] as String),
        durationMinutes: json['durationMinutes'] as int,
      );
}

class UserProfile {
  final String name;
  final String role;
  final String avatarUrl;

  UserProfile({
    required this.name,
    required this.role,
    required this.avatarUrl,
  });

  Map<String, dynamic> toJson() => {
        'name': name,
        'role': role,
        'avatarUrl': avatarUrl,
      };

  factory UserProfile.fromJson(Map<String, dynamic> json) => UserProfile(
        name: json['name'] as String,
        role: json['role'] as String,
        avatarUrl: json['avatarUrl'] as String,
      );

  UserProfile copyWith({String? name, String? role, String? avatarUrl}) {
    return UserProfile(
      name: name ?? this.name,
      role: role ?? this.role,
      avatarUrl: avatarUrl ?? this.avatarUrl,
    );
  }
}

class Preferences {
  final bool dailyReminder;
  final String reminderTime;
  final bool soundEffects;

  Preferences({
    required this.dailyReminder,
    required this.reminderTime,
    required this.soundEffects,
  });

  Map<String, dynamic> toJson() => {
        'dailyReminder': dailyReminder,
        'reminderTime': reminderTime,
        'soundEffects': soundEffects,
      };

  factory Preferences.fromJson(Map<String, dynamic> json) => Preferences(
        dailyReminder: json['dailyReminder'] as bool,
        reminderTime: json['reminderTime'] as String,
        soundEffects: json['soundEffects'] as bool,
      );

  Preferences copyWith({bool? dailyReminder, String? reminderTime, bool? soundEffects}) {
    return Preferences(
      dailyReminder: dailyReminder ?? this.dailyReminder,
      reminderTime: reminderTime ?? this.reminderTime,
      soundEffects: soundEffects ?? this.soundEffects,
    );
  }
}
