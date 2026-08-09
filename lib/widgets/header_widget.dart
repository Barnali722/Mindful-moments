import 'package:flutter/material.dart';
import '../models/types.dart';

class HeaderWidget extends StatelessWidget {
  final UserProfile profile;
  final VoidCallback onAvatarClick;

  const HeaderWidget({
    super.key,
    required this.profile,
    required this.onAvatarClick,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFF0F1115),
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
      child: SafeArea(
        bottom: false,
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            // Greeting & App Title
            Row(
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: const Color(0xFF6366F1).withOpacity(0.2),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: const Color(0xFF6366F1).withOpacity(0.3),
                    ),
                  ),
                  child: const Icon(
                    Icons.spa_rounded,
                    color: Color(0xFF818CF8),
                    size: 22,
                  ),
                ),
                const SizedBox(width: 12),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      'Mindful Moments',
                      style: TextStyle(
                        fontFamily: 'Manrope',
                        fontSize: 18,
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFFF8FAFC),
                      ),
                    ),
                    Text(
                      'Welcome back, ${profile.name.split(' ').first}',
                      style: const TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w500,
                        color: Color(0xFF94A3B8),
                      ),
                    ),
                  ],
                ),
              ],
            ),

            // Profile Avatar Button
            GestureDetector(
              onTap: onAvatarClick,
              child: Container(
                padding: const EdgeInsets.all(2),
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(
                    color: const Color(0xFF6366F1).withOpacity(0.5),
                    width: 2,
                  ),
                ),
                child: CircleAvatar(
                  radius: 18,
                  backgroundColor: const Color(0xFF1A1D23),
                  backgroundImage: NetworkImage(profile.avatarUrl),
                  child: profile.avatarUrl.isEmpty
                      ? const Icon(Icons.person, color: Color(0xFF94A3B8))
                      : null,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
