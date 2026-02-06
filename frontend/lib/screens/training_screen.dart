import 'package:flutter/material.dart';

// SurMaRoute Brand Colors
const Color primaryOrange = Color(0xFFEE8424);
const Color darkGray = Color(0xFF414345);
const Color accentGreen = Color(0xFF3FAC05);

class TrainingScreen extends StatelessWidget {
  const TrainingScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              const Text(
                'Training',
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  fontFamily: 'Playfair Display',
                ),
              ),
              const SizedBox(height: 24),

              // VR Training Card
              _buildVRTrainingCard(),
              const SizedBox(height: 24),

              // Courses
              const Text(
                'Courses',
                style: TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                  fontFamily: 'Playfair Display',
                ),
              ),
              const SizedBox(height: 16),
              _buildCourseItem(
                'Defensive Driving Basics',
                100,
                'completed',
                '8 lessons',
                '45 min',
              ),
              const SizedBox(height: 12),
              _buildCourseItem(
                'Highway Safety & Merging',
                60,
                'in-progress',
                '12 lessons',
                '1h 20min',
              ),
              const SizedBox(height: 12),
              _buildCourseItem(
                'Night Driving Mastery',
                0,
                'locked',
                '10 lessons',
                '55 min',
              ),
              const SizedBox(height: 24),

              // Badges
              const Text(
                'Your Badges',
                style: TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                  fontFamily: 'Playfair Display',
                ),
              ),
              const SizedBox(height: 16),
              _buildBadgesGrid(),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildVRTrainingCard() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [primaryOrange, Color(0xFFFFA500)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Icon(
                  Icons.vrpano_outlined,
                  color: Colors.white,
                  size: 32,
                ),
                const SizedBox(height: 12),
                const Text(
                  'VR Training',
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.bold,
                    color: Colors.white,
                    fontFamily: 'Playfair Display',
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'Practice dangerous scenarios safely',
                  style: TextStyle(
                    fontSize: 14,
                    color: Colors.white.withOpacity(0.9),
                  ),
                ),
                const SizedBox(height: 16),
                ElevatedButton.icon(
                  onPressed: () {},
                  icon: const Icon(Icons.play_arrow),
                  label: const Text('Start Session'),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: Colors.white,
                    foregroundColor: primaryOrange,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(10),
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 16),
          Container(
            width: 80,
            height: 80,
            decoration: BoxDecoration(
              color: Colors.white.withOpacity(0.2),
              borderRadius: BorderRadius.circular(40),
            ),
            child: Icon(
              Icons.vrpano,
              color: Colors.white.withOpacity(0.8),
              size: 48,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCourseItem(
    String title,
    int progress,
    String status,
    String lessons,
    String duration,
  ) {
    IconData statusIcon;
    Color statusColor;

    switch (status) {
      case 'completed':
        statusIcon = Icons.check_circle;
        statusColor = accentGreen;
        break;
      case 'in-progress':
        statusIcon = Icons.play_circle_outline;
        statusColor = primaryOrange;
        break;
      default:
        statusIcon = Icons.lock_outline;
        statusColor = Colors.grey;
    }

    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 10,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      '$lessons • $duration',
                      style: TextStyle(
                        fontSize: 13,
                        color: darkGray,
                      ),
                    ),
                  ],
                ),
              ),
              Icon(statusIcon, color: statusColor, size: 28),
            ],
          ),
          if (status != 'locked') ...[
            const SizedBox(height: 12),
            ClipRRect(
              borderRadius: BorderRadius.circular(4),
              child: LinearProgressIndicator(
                value: progress / 100,
                backgroundColor: Colors.grey[200],
                valueColor: AlwaysStoppedAnimation<Color>(
                  status == 'completed' ? accentGreen : primaryOrange,
                ),
                minHeight: 6,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              '$progress% completed',
              style: TextStyle(
                fontSize: 12,
                color: darkGray,
              ),
            ),
          ],
        ],
      ),
    );
  }

  Widget _buildBadgesGrid() {
    final badges = [
      {'name': 'Safety Pioneer', 'earned': true, 'icon': '🛡️'},
      {'name': 'Focus Master', 'earned': true, 'icon': '🎯'},
      {'name': 'Road Warrior', 'earned': false, 'icon': '⚔️'},
      {'name': 'Night Driver', 'earned': false, 'icon': '🌙'},
    ];

    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        crossAxisSpacing: 12,
        mainAxisSpacing: 12,
        childAspectRatio: 1.3,
      ),
      itemCount: badges.length,
      itemBuilder: (context, index) {
        final badge = badges[index];
        final earned = badge['earned'] as bool;
        return Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: earned ? Colors.white : Colors.grey[100],
            borderRadius: BorderRadius.circular(12),
            boxShadow: earned
                ? [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.05),
                      blurRadius: 10,
                      offset: const Offset(0, 2),
                    ),
                  ]
                : null,
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                badge['icon'] as String,
                style: TextStyle(
                  fontSize: 32,
                  color: earned ? null : Colors.grey,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                badge['name'] as String,
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w500,
                  color: earned ? Colors.black : Colors.grey,
                ),
                textAlign: TextAlign.center,
              ),
              if (!earned)
                Text(
                  'Locked',
                  style: TextStyle(
                    fontSize: 11,
                    color: Colors.grey,
                  ),
                ),
            ],
          ),
        );
      },
    );
  }
}
