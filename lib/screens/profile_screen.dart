import 'package:flutter/material.dart';
import '../models/types.dart';
import '../services/office_db.dart';

class ProfileScreen extends StatefulWidget {
  final VoidCallback onProfileUpdated;

  const ProfileScreen({super.key, required this.onProfileUpdated});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  late TextEditingController _nameController;
  late TextEditingController _roleController;
  Preferences? _preferences;
  UserProfile? _profile;
  bool _isLoading = true;
  bool _isSaving = false;

  @override
  void initState() {
    super.initState();
    _nameController = TextEditingController();
    _roleController = TextEditingController();
    _loadProfileAndPrefs();
  }

  Future<void> _loadProfileAndPrefs() async {
    setState(() => _isLoading = true);
    final prof = await OfficeDB.getProfile();
    final prefs = await OfficeDB.getPreferences();
    setState(() {
      _profile = prof;
      _preferences = prefs;
      _nameController.text = prof.name;
      _roleController.text = prof.role;
      _isLoading = false;
    });
  }

  Future<void> _handleSaveProfile() async {
    if (_profile == null) return;
    setState(() => _isSaving = true);
    final updated = _profile!.copyWith(
      name: _nameController.text.trim(),
      role: _roleController.text.trim(),
    );
    await OfficeDB.updateProfile(updated);
    widget.onProfileUpdated();
    setState(() => _isSaving = false);
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Profile updated successfully!'),
          backgroundColor: Color(0xFF22C55E),
          duration: Duration(seconds: 2),
        ),
      );
    }
  }

  Future<void> _handleTogglePreference({bool? dailyReminder, bool? soundEffects}) async {
    if (_preferences == null) return;
    final updated = _preferences!.copyWith(
      dailyReminder: dailyReminder ?? _preferences!.dailyReminder,
      soundEffects: soundEffects ?? _preferences!.soundEffects,
    );
    setState(() {
      _preferences = updated;
    });
    await OfficeDB.updatePreferences(updated);
  }

  Future<void> _handleResetDatabase() async {
    final confirm = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: const Color(0xFF1A1D23),
        title: const Text('Reset Database', style: TextStyle(color: Colors.white)),
        content: const Text(
          'Are you sure you want to reset all moods, sessions, and settings to default data?',
          style: TextStyle(color: Color(0xFF94A3B8)),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(ctx).pop(false),
            child: const Text('Cancel', style: TextStyle(color: Color(0xFF94A3B8))),
          ),
          ElevatedButton(
            onPressed: () => Navigator.of(ctx).pop(true),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFFEF4444),
              foregroundColor: Colors.white,
            ),
            child: const Text('Reset All'),
          ),
        ],
      ),
    );

    if (confirm == true) {
      await OfficeDB.resetDatabase();
      await _loadProfileAndPrefs();
      widget.onProfileUpdated();
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Database reset to defaults.'),
            backgroundColor: Color(0xFFEF4444),
            duration: Duration(seconds: 2),
          ),
        );
      }
    }
  }

  @override
  void dispose() {
    _nameController.dispose();
    _roleController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return const Center(
        child: CircularProgressIndicator(color: Color(0xFF6366F1)),
      );
    }

    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Banner Header
          const Text(
            'Profile & Preferences',
            style: TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: Color(0xFFF8FAFC),
            ),
          ),
          const SizedBox(height: 6),
          const Text(
            'Customize your account details and notification settings.',
            style: TextStyle(
              fontSize: 14,
              color: Color(0xFF94A3B8),
            ),
          ),

          const SizedBox(height: 24),

          // User Card Details Input
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              color: const Color(0xFF1A1D23),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: Colors.white.withOpacity(0.05)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    CircleAvatar(
                      radius: 30,
                      backgroundColor: const Color(0xFF0F1115),
                      backgroundImage: NetworkImage(_profile?.avatarUrl ?? ''),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            _profile?.name ?? '',
                            style: const TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.bold,
                              color: Color(0xFFF8FAFC),
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            _profile?.role ?? '',
                            style: const TextStyle(
                              fontSize: 13,
                              color: Color(0xFF94A3B8),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 20),
                const Text(
                  'Full Name',
                  style: TextStyle(fontSize: 13, color: Color(0xFF94A3B8)),
                ),
                const SizedBox(height: 6),
                TextField(
                  controller: _nameController,
                  style: const TextStyle(color: Color(0xFFF8FAFC), fontSize: 14),
                  decoration: InputDecoration(
                    filled: true,
                    fillColor: const Color(0xFF0F1115),
                    contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide(color: Colors.white.withOpacity(0.05)),
                    ),
                  ),
                ),
                const SizedBox(height: 14),
                const Text(
                  'Title / Role',
                  style: TextStyle(fontSize: 13, color: Color(0xFF94A3B8)),
                ),
                const SizedBox(height: 6),
                TextField(
                  controller: _roleController,
                  style: const TextStyle(color: Color(0xFFF8FAFC), fontSize: 14),
                  decoration: InputDecoration(
                    filled: true,
                    fillColor: const Color(0xFF0F1115),
                    contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide(color: Colors.white.withOpacity(0.05)),
                    ),
                  ),
                ),
                const SizedBox(height: 20),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: _isSaving ? null : _handleSaveProfile,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF6366F1),
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                    ),
                    child: _isSaving
                        ? const SizedBox(
                            width: 20,
                            height: 20,
                            child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white),
                          )
                        : const Text('Save Profile Changes', style: TextStyle(fontWeight: FontWeight.bold)),
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 24),

          // Preferences & Notifications Card
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              color: const Color(0xFF1A1D23),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: Colors.white.withOpacity(0.05)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Preferences',
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFFF8FAFC),
                  ),
                ),
                const SizedBox(height: 16),
                SwitchListTile(
                  title: const Text('Daily Check-in Reminder', style: TextStyle(color: Color(0xFFF8FAFC), fontSize: 14)),
                  subtitle: const Text('Receive gentle daily reminders to log mood.', style: TextStyle(color: Color(0xFF94A3B8), fontSize: 12)),
                  value: _preferences?.dailyReminder ?? true,
                  activeColor: const Color(0xFF6366F1),
                  contentPadding: EdgeInsets.zero,
                  onChanged: (val) => _handleTogglePreference(dailyReminder: val),
                ),
                const Divider(color: Color(0xFF2D333F)),
                SwitchListTile(
                  title: const Text('Timer Sound Effects', style: TextStyle(color: Color(0xFFF8FAFC), fontSize: 14)),
                  subtitle: const Text('Play subtle chime when micro-break finishes.', style: TextStyle(color: Color(0xFF94A3B8), fontSize: 12)),
                  value: _preferences?.soundEffects ?? true,
                  activeColor: const Color(0xFF6366F1),
                  contentPadding: EdgeInsets.zero,
                  onChanged: (val) => _handleTogglePreference(soundEffects: val),
                ),
              ],
            ),
          ),

          const SizedBox(height: 28),

          // Dangerous Actions Card
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              color: const Color(0xFF1A1D23),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: const Color(0xFFEF4444).withOpacity(0.3)),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Reset App Data',
                      style: TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.bold,
                        color: Color(0xFFEF4444),
                      ),
                    ),
                    SizedBox(height: 2),
                    Text(
                      'Restore default initial dataset.',
                      style: TextStyle(fontSize: 12, color: Color(0xFF94A3B8)),
                    ),
                  ],
                ),
                OutlinedButton(
                  onPressed: _handleResetDatabase,
                  style: OutlinedButton.styleFrom(
                    foregroundColor: const Color(0xFFEF4444),
                    side: const BorderSide(color: Color(0xFFEF4444)),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(10),
                    ),
                  ),
                  child: const Text('Reset'),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
