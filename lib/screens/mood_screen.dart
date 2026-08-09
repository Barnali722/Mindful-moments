import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../models/types.dart';
import '../data/initial_data.dart';
import '../services/office_db.dart';

class MoodScreen extends StatefulWidget {
  final VoidCallback onNavigateToRefresh;

  const MoodScreen({super.key, required this.onNavigateToRefresh});

  @override
  State<MoodScreen> createState() => _MoodScreenState();
}

class _MoodScreenState extends State<MoodScreen> {
  MoodType _selectedMood = MoodType.calm;
  double _intensity = 3.0;
  final TextEditingController _noteController = TextEditingController();
  List<MoodEntry> _recentMoods = [];
  bool _isLoading = true;
  bool _isSaving = false;

  @override
  void initState() {
    super.initState();
    _loadMoods();
  }

  Future<void> _loadMoods() async {
    setState(() => _isLoading = true);
    final moods = await OfficeDB.getMoods();
    setState(() {
      _recentMoods = moods;
      _isLoading = false;
    });
  }

  Future<void> _handleSaveMood() async {
    setState(() => _isSaving = true);
    await OfficeDB.addMood(
      mood: _selectedMood,
      intensity: _intensity.toInt(),
      note: _noteController.text.trim().isEmpty ? null : _noteController.text.trim(),
    );
    _noteController.clear();
    await _loadMoods();
    setState(() => _isSaving = false);
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Mood logged successfully!'),
          backgroundColor: Color(0xFF22C55E),
          duration: Duration(seconds: 2),
        ),
      );
    }
  }

  @override
  void dispose() {
    _noteController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final currentMoodConfig = MOODS.firstWhere(
      (m) => m.id == _selectedMood,
      orElse: () => MOODS[1],
    );

    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Banner / Header title
          const Text(
            'How are you feeling right now?',
            style: TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: Color(0xFFF8FAFC),
            ),
          ),
          const SizedBox(height: 6),
          const Text(
            'Check in with yourself to track your mental wellbeing.',
            style: TextStyle(
              fontSize: 14,
              color: Color(0xFF94A3B8),
            ),
          ),

          const SizedBox(height: 24),

          // Mood Selector Buttons Grid
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: MOODS.map((config) {
              final isSelected = _selectedMood == config.id;
              return GestureDetector(
                onTap: () => setState(() => _selectedMood = config.id),
                child: Column(
                  children: [
                    AnimatedContainer(
                      duration: const Duration(milliseconds: 200),
                      width: 56,
                      height: 56,
                      decoration: BoxDecoration(
                        color: isSelected ? config.hexBg : const Color(0xFF1A1D23),
                        shape: BoxShape.circle,
                        border: Border.all(
                          color: isSelected ? config.textColor : Colors.white.withOpacity(0.05),
                          width: isSelected ? 2 : 1,
                        ),
                        boxShadow: isSelected
                            ? [
                                BoxShadow(
                                  color: config.ringColor.withOpacity(0.4),
                                  blurRadius: 12,
                                  spreadRadius: 2,
                                )
                              ]
                            : [],
                      ),
                      child: Icon(
                        config.icon,
                        color: isSelected ? config.textColor : const Color(0xFF94A3B8),
                        size: 28,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      config.label[0].toUpperCase() + config.label.substring(1),
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                        color: isSelected ? config.textColor : const Color(0xFF94A3B8),
                      ),
                    ),
                  ],
                ),
              );
            }).toList(),
          ),

          const SizedBox(height: 24),

          // Intensity & Note Container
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
                // Intensity Slider Header
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      'Intensity Level',
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                        color: Color(0xFFF8FAFC),
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: currentMoodConfig.bgColor,
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text(
                        '${_intensity.toInt()} / 5',
                        style: TextStyle(
                          fontSize: 13,
                          fontWeight: FontWeight.bold,
                          color: currentMoodConfig.textColor,
                        ),
                      ),
                    ),
                  ],
                ),

                const SizedBox(height: 12),

                // Intensity Slider
                SliderTheme(
                  data: SliderThemeData(
                    activeTrackColor: currentMoodConfig.ringColor,
                    inactiveTrackColor: const Color(0xFF2D333F),
                    thumbColor: currentMoodConfig.textColor,
                    overlayColor: currentMoodConfig.ringColor.withOpacity(0.2),
                    valueIndicatorColor: currentMoodConfig.hexBg,
                  ),
                  child: Slider(
                    value: _intensity,
                    min: 1.0,
                    max: 5.0,
                    divisions: 4,
                    label: _intensity.toInt().toString(),
                    onChanged: (val) => setState(() => _intensity = val),
                  ),
                ),

                const SizedBox(height: 16),

                // Optional Note Input Field
                const Text(
                  'Reflection / Note (Optional)',
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w500,
                    color: Color(0xFF94A3B8),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: _noteController,
                  maxLines: 3,
                  style: const TextStyle(color: Color(0xFFF8FAFC), fontSize: 14),
                  decoration: InputDecoration(
                    hintText: 'What contributed to feeling ${currentMoodConfig.label}?',
                    hintStyle: const TextStyle(color: Color(0xFF64748B)),
                    filled: true,
                    fillColor: const Color(0xFF0F1115),
                    contentPadding: const EdgeInsets.all(14),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide(color: Colors.white.withOpacity(0.05)),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide(color: currentMoodConfig.ringColor),
                    ),
                  ),
                ),

                const SizedBox(height: 20),

                // Save Mood Button
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: _isSaving ? null : _handleSaveMood,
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
                            child: CircularProgressIndicator(
                              strokeWidth: 2,
                              color: Colors.white,
                            ),
                          )
                        : const Text(
                            'Log Mood Check-in',
                            style: TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
                          ),
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 24),

          // Quick Micro-Break CTA Card
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF312E81), Color(0xFF1E1B4B)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: const Color(0xFF6366F1).withOpacity(0.3)),
            ),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'Need a micro-break?',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                          color: Color(0xFFF8FAFC),
                        ),
                      ),
                      const SizedBox(height: 4),
                      const Text(
                        'Try guided breathing or stretching to reset your mind.',
                        style: TextStyle(
                          fontSize: 13,
                          color: Color(0xFFA5B4FC),
                        ),
                      ),
                      const SizedBox(height: 12),
                      ElevatedButton(
                        onPressed: widget.onNavigateToRefresh,
                        style: ElevatedButton.styleFrom(
                          backgroundColor: Colors.white,
                          foregroundColor: const Color(0xFF312E81),
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(10),
                          ),
                        ),
                        child: const Text(
                          'Explore Activities',
                          style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                        ),
                      ),
                    ],
                  ),
                ),
                const Icon(
                  Icons.self_improvement_rounded,
                  color: Color(0xFFA5B4FC),
                  size: 56,
                ),
              ],
            ),
          ),

          const SizedBox(height: 28),

          // Recent Entries Section Header
          const Text(
            'Recent Check-ins',
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.bold,
              color: Color(0xFFF8FAFC),
            ),
          ),
          const SizedBox(height: 12),

          if (_isLoading)
            const Center(
              child: Padding(
                padding: EdgeInsets.all(24.0),
                child: CircularProgressIndicator(color: Color(0xFF6366F1)),
              ),
            )
          else if (_recentMoods.isEmpty)
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: const Color(0xFF1A1D23),
                borderRadius: BorderRadius.circular(16),
              ),
              child: const Center(
                child: Text(
                  'No mood logs yet. Log your first check-in above!',
                  style: TextStyle(color: Color(0xFF94A3B8), fontSize: 14),
                ),
              ),
            )
          else
            ListView.separated(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: _recentMoods.take(5).length,
              separatorBuilder: (ctx, idx) => const SizedBox(height: 10),
              itemBuilder: (ctx, idx) {
                final entry = _recentMoods[idx];
                final moodConfig = MOODS.firstWhere(
                  (m) => m.id == entry.mood,
                  orElse: () => MOODS[1],
                );
                return Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: const Color(0xFF1A1D23),
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: Colors.white.withOpacity(0.04)),
                  ),
                  child: Row(
                    children: [
                      Container(
                        width: 44,
                        height: 44,
                        decoration: BoxDecoration(
                          color: moodConfig.bgColor,
                          shape: BoxShape.circle,
                        ),
                        child: Icon(moodConfig.icon, color: moodConfig.textColor, size: 24),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Text(
                                  moodConfig.label[0].toUpperCase() + moodConfig.label.substring(1),
                                  style: const TextStyle(
                                    fontSize: 15,
                                    fontWeight: FontWeight.bold,
                                    color: Color(0xFFF8FAFC),
                                  ),
                                ),
                                const SizedBox(width: 8),
                                if (entry.intensity != null)
                                  Container(
                                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                    decoration: BoxDecoration(
                                      color: const Color(0xFF2D333F),
                                      borderRadius: BorderRadius.circular(6),
                                    ),
                                    child: Text(
                                      '${entry.intensity}/5',
                                      style: const TextStyle(
                                        fontSize: 11,
                                        fontWeight: FontWeight.w600,
                                        color: Color(0xFF94A3B8),
                                      ),
                                    ),
                                  ),
                              ],
                            ),
                            if (entry.note != null && entry.note!.isNotEmpty) ...[
                              const SizedBox(height: 4),
                              Text(
                                entry.note!,
                                style: const TextStyle(
                                  fontSize: 13,
                                  color: Color(0xFFCBD5E1),
                                ),
                              ),
                            ],
                          ],
                        ),
                      ),
                      Text(
                        DateFormat('MMM d, h:mm a').format(entry.timestamp),
                        style: const TextStyle(
                          fontSize: 11,
                          color: Color(0xFF64748B),
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
        ],
      ),
    );
  }
}
