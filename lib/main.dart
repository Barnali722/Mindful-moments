import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'screens/main_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
  ]);
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
      systemNavigationBarColor: Color(0xFF1A1D23),
      systemNavigationBarIconBrightness: Brightness.light,
    ),
  );
  runApp(const MindfulMomentsApp());
}

class MindfulMomentsApp extends StatelessWidget {
  const MindfulMomentsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Mindful Moments',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.dark,
      darkTheme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0F1115),
        primaryColor: const Color(0xFF6366F1),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF6366F1),
          surface: Color(0xFF1A1D23),
          background: Color(0xFF0F1115),
          secondary: Color(0xFF38BDF8),
        ),
        textTheme: GoogleFonts.manropeTextTheme(
          ThemeData.dark().textTheme.apply(
                bodyColor: const Color(0xFFF8FAFC),
                displayColor: const Color(0xFFF8FAFC),
              ),
        ),
        useMaterial3: true,
      ),
      home: const MainScreen(),
    );
  }
}
