import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'state.dart';
import 'theme.dart';
import 'screens/entry.dart';
import 'screens/shell.dart';
import 'screens/property.dart';
import 'screens/units_booking.dart';
import 'screens/loan.dart';
import 'screens/misc.dart';
import 'screens/dashboards.dart';
import 'screens/upload.dart';
import 'screens/tools.dart';
import 'screens/engage.dart';

void main() => runApp(
      ChangeNotifierProvider(create: (_) => AppState(), child: const LaunchNestApp()),
    );

class LaunchNestApp extends StatelessWidget {
  const LaunchNestApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'LaunchNest',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        scaffoldBackgroundColor: C.bg,
        colorScheme: ColorScheme.fromSeed(seedColor: C.blue),
        splashFactory: NoSplash.splashFactory,
      ),
      initialRoute: '/',
      routes: {
        '/': (_) => const SplashScreen(),
        '/onboarding': (_) => const OnboardingScreen(),
        '/login': (_) => const LoginScreen(),
        '/shell': (_) => const ShellScreen(),
        '/property': (_) => const PropertyScreen(),
        '/units': (_) => const UnitsScreen(),
        '/booking': (_) => const BookingScreen(),
        '/loan': (_) => const LoanScreen(),
        '/notifications': (_) => const NotificationsScreen(),
        '/construction': (_) => const ConstructionScreen(),
        '/builder': (_) => const BuilderDashScreen(),
        '/admin': (_) => const AdminDashScreen(),
        '/upload': (_) => const UploadScreen(),
        '/emi-rent': (_) => const EmiRentScreen(),
        '/insights': (_) => const InsightsScreen(),
        '/escrow': (_) => const EscrowScreen(),
        '/vault': (_) => const VaultScreen(),
        '/chat': (_) => const ChatScreen(),
        '/referral': (_) => const ReferralScreen(),
      },
    );
  }
}
