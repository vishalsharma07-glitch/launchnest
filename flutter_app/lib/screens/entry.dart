import 'dart:async';
import 'package:flutter/material.dart';
import '../theme.dart';
import '../widgets.dart';

const _blueHero = LinearGradient(
  begin: Alignment.topCenter,
  end: Alignment.bottomCenter,
  colors: [Color(0xFF1A3FD6), Color(0xFF0A2BB0), Color(0xFF06165F)],
  stops: [0, .45, 1],
);

// ---------- Splash ----------

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});
  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> with SingleTickerProviderStateMixin {
  late final AnimationController ring =
      AnimationController(vsync: this, duration: const Duration(milliseconds: 2400))..repeat();
  Timer? t;

  @override
  void initState() {
    super.initState();
    t = Timer(const Duration(milliseconds: 2600), () {
      // Skip auto-advance when another route was deep-linked on top of '/'.
      if (mounted && (ModalRoute.of(context)?.isCurrent ?? false)) {
        Navigator.of(context).pushReplacementNamed('/onboarding');
      }
    });
  }

  @override
  void dispose() {
    ring.dispose();
    t?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(gradient: _blueHero),
        child: Stack(children: [
          Positioned(top: -60, right: -50, child: _glow(240, const Color(0x4700B67A))),
          Positioned(bottom: 40, left: -60, child: _glow(220, const Color(0x405B8CFF))),
          Center(
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              SizedBox(
                width: 128,
                height: 128,
                child: Stack(alignment: Alignment.center, children: [
                  AnimatedBuilder(
                    animation: ring,
                    builder: (_, __) => Opacity(
                      opacity: (1 - ring.value) * .55,
                      child: Transform.scale(
                        scale: .7 + ring.value * .9,
                        child: Container(
                          width: 128,
                          height: 128,
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(36),
                            border: Border.all(color: const Color(0x80FFFFFF), width: 1.5),
                          ),
                        ),
                      ),
                    ),
                  ),
                  Container(
                    width: 104,
                    height: 104,
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(30),
                      boxShadow: const [BoxShadow(color: Color(0x80000000), blurRadius: 30, offset: Offset(0, 20))],
                    ),
                    child: const Center(child: _Logo(size: 54)),
                  ),
                ]),
              ),
              const SizedBox(height: 30),
              Text('LaunchNest', style: serif(38, color: Colors.white)),
              const SizedBox(height: 6),
              Text('Verified Homes. Direct Booking.', style: serif(16, color: const Color(0xC7FFFFFF), italic: true)),
            ]),
          ),
          Positioned(
            bottom: 54,
            left: 0,
            right: 0,
            child: Center(
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 8),
                decoration: BoxDecoration(
                  color: const Color(0x1FFFFFFF),
                  borderRadius: BorderRadius.circular(30),
                  border: Border.all(color: const Color(0x2EFFFFFF)),
                ),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  const Icon(Icons.verified_user_outlined, size: 15, color: Colors.white),
                  const SizedBox(width: 7),
                  Text('RERA-VERIFIED MARKETPLACE', style: sans(12, w: 700, color: Colors.white, ls: .4)),
                ]),
              ),
            ),
          ),
          Positioned(
            top: 52,
            right: 22,
            child: GestureDetector(
              onTap: () => Navigator.of(context).pushReplacementNamed('/onboarding'),
              child: Text('Skip', style: sans(13, w: 600, color: const Color(0xB3FFFFFF))),
            ),
          ),
        ]),
      ),
    );
  }

  Widget _glow(double d, Color c) =>
      Container(width: d, height: d, decoration: BoxDecoration(shape: BoxShape.circle, color: c));
}

class _Logo extends StatelessWidget {
  final double size;
  const _Logo({this.size = 54});
  @override
  Widget build(BuildContext context) => Stack(alignment: Alignment.center, children: [
        Icon(Icons.home_outlined, size: size, color: C.blueDeep),
        Positioned(bottom: size * .16, child: Icon(Icons.check_rounded, size: size * .4, color: C.emerald)),
      ]);
}

// ---------- Onboarding ----------

class OnboardingScreen extends StatefulWidget {
  const OnboardingScreen({super.key});
  @override
  State<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends State<OnboardingScreen> {
  int step = 0;

  static final _steps = [
    (
      accent: C.blue,
      pre: 'Find ',
      hi: 'RERA-approved',
      post: ' projects you can trust',
      body: 'Every listing is verified against the official RERA registry — no fake inventory, no surprises.',
    ),
    (
      accent: C.emerald,
      pre: 'Book ',
      hi: 'directly',
      post: ' from builders',
      body: 'Transparent pricing, zero brokerage. Reserve your flat and pay a token straight to the developer.',
    ),
    (
      accent: C.purple,
      pre: 'Track ',
      hi: 'construction',
      post: ' & paperwork live',
      body: 'Follow milestones, site photos and document status from booking to handover — all in one place.',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final s = _steps[step];
    final last = step == 2;
    return Scaffold(
      body: Column(children: [
        SizedBox(
          height: 440,
          width: double.infinity,
          child: ClipRRect(
            borderRadius: const BorderRadius.vertical(bottom: Radius.circular(38)),
            child: [_stageRera(), _stageDirect(), _stageTrack()][step],
          ),
        ),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(30, 28, 30, 28),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              RichText(
                text: TextSpan(style: serif(30, height: 1.14), children: [
                  TextSpan(text: s.pre),
                  TextSpan(text: s.hi, style: serif(30, color: s.accent, italic: true)),
                  TextSpan(text: s.post),
                ]),
              ),
              const SizedBox(height: 14),
              Text(s.body, style: sans(14.5, color: C.mutedDark, height: 1.55)),
              const Spacer(),
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Row(children: [
                  for (var i = 0; i < 3; i++)
                    AnimatedContainer(
                      duration: const Duration(milliseconds: 200),
                      width: i == step ? 26 : 7,
                      height: 7,
                      margin: const EdgeInsets.only(right: 7),
                      decoration: BoxDecoration(
                        color: i == step ? C.blue : const Color(0xFFDFE3EC),
                        borderRadius: BorderRadius.circular(4),
                      ),
                    ),
                ]),
                GestureDetector(
                  onTap: () => Navigator.of(context).pushReplacementNamed('/login'),
                  child: Text('Skip', style: sans(13, w: 700, color: C.muted)),
                ),
              ]),
              const SizedBox(height: 18),
              PrimaryButton(
                last ? 'Get started' : 'Continue',
                icon: Icons.arrow_forward_rounded,
                onTap: () => last ? Navigator.of(context).pushReplacementNamed('/login') : setState(() => step++),
              ),
            ]),
          ),
        ),
      ]),
    );
  }

  Widget _glass({required Widget child, EdgeInsets padding = const EdgeInsets.all(14)}) => Container(
        padding: padding,
        decoration: BoxDecoration(
          color: const Color(0x29FFFFFF),
          borderRadius: BorderRadius.circular(18),
          border: Border.all(color: const Color(0x47FFFFFF)),
        ),
        child: child,
      );

  Widget _stageRera() => Container(
        decoration: const BoxDecoration(gradient: _blueHero),
        child: Stack(children: [
          Positioned(
            top: 74,
            left: 34,
            child: Container(
              width: 184,
              height: 220,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(24),
                gradient: const LinearGradient(
                    begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0A2540), Color(0xFF3B6FD4)]),
              ),
            ),
          ),
          Positioned(
            top: 150,
            right: 28,
            child: _glass(
              child: SizedBox(
                width: 176,
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Row(children: [
                    Container(
                      width: 30,
                      height: 30,
                      decoration: BoxDecoration(color: C.emerald, borderRadius: BorderRadius.circular(9)),
                      child: const Icon(Icons.verified_user_outlined, size: 17, color: Colors.white),
                    ),
                    const SizedBox(width: 8),
                    Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text('RERA Approved', style: sans(12, w: 800, color: Colors.white)),
                      Text('P51800012345', style: sans(10, color: const Color(0xB3FFFFFF))),
                    ]),
                  ]),
                  const SizedBox(height: 10),
                  Container(height: 7, decoration: BoxDecoration(color: const Color(0x47FFFFFF), borderRadius: BorderRadius.circular(4))),
                  const SizedBox(height: 6),
                  FractionallySizedBox(
                    widthFactor: .7,
                    child: Container(height: 7, decoration: BoxDecoration(color: const Color(0x2EFFFFFF), borderRadius: BorderRadius.circular(4))),
                  ),
                ]),
              ),
            ),
          ),
          Positioned(
            bottom: 34,
            left: 40,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 7),
              decoration: BoxDecoration(
                color: const Color(0x29FFFFFF),
                borderRadius: BorderRadius.circular(30),
                border: Border.all(color: const Color(0x40FFFFFF)),
              ),
              child: Row(mainAxisSize: MainAxisSize.min, children: [
                Container(width: 7, height: 7, decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0xFF00FFB0))),
                const SizedBox(width: 7),
                Text('12,400+ verified projects', style: sans(11, w: 700, color: Colors.white)),
              ]),
            ),
          ),
        ]),
      );

  Widget _stageDirect() => Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [Color(0xFF0F8A63), Color(0xFF067A52), Color(0xFF04412F)],
              stops: [0, .45, 1]),
        ),
        child: Stack(children: [
          Positioned(
            top: 80,
            left: 0,
            right: 0,
            child: Center(
              child: Container(
                width: 228,
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(color: const Color(0xF2FFFFFF), borderRadius: BorderRadius.circular(22)),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Row(children: [
                    Container(
                      width: 40,
                      height: 40,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(12),
                        gradient: const LinearGradient(
                            begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0A2540), Color(0xFF3B6FD4)]),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text('Auric Developers', style: sans(13, w: 800)),
                      Row(children: [
                        const Icon(Icons.star_rounded, size: 12, color: C.emerald),
                        const SizedBox(width: 3),
                        Text('Verified builder', style: sans(10, w: 700, color: C.emerald)),
                      ]),
                    ]),
                  ]),
                  const SizedBox(height: 12),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                    decoration: BoxDecoration(color: const Color(0xFFF3F5FA), borderRadius: BorderRadius.circular(13)),
                    child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                      Text('Direct price', style: sans(11, w: 600, color: C.mutedDark)),
                      Text('₹2.4 Cr', style: sans(14, w: 800)),
                    ]),
                  ),
                  const SizedBox(height: 8),
                  Container(
                    height: 40,
                    decoration: BoxDecoration(color: C.blue, borderRadius: BorderRadius.circular(13)),
                    child: Center(child: Text('Reserve flat — 0% brokerage', style: sans(12, w: 800, color: Colors.white))),
                  ),
                ]),
              ),
            ),
          ),
          Positioned(
            bottom: 30,
            right: 30,
            child: _glass(
              padding: const EdgeInsets.all(13),
              child: const Icon(Icons.place_outlined, size: 26, color: Colors.white),
            ),
          ),
        ]),
      );

  Widget _stageTrack() => Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [Color(0xFF3F2A5E), Color(0xFF2A1C44), Color(0xFF160E29)],
              stops: [0, .5, 1]),
        ),
        child: Stack(children: [
          Positioned(
            top: 70,
            left: 30,
            right: 30,
            child: Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(color: const Color(0xF2FFFFFF), borderRadius: BorderRadius.circular(22)),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('Construction progress', style: sans(12, w: 800)),
                const SizedBox(height: 12),
                for (final (label, done) in [('Foundation & structure', true), ('Brickwork — 14th floor', true), ('Finishing & handover', false)])
                  Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: Row(children: [
                      Container(
                        width: 22,
                        height: 22,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: done ? C.emerald : null,
                          border: done ? null : Border.all(color: const Color(0xFFD6DAE4), width: 2),
                        ),
                        child: done ? const Icon(Icons.check_rounded, size: 14, color: Colors.white) : null,
                      ),
                      const SizedBox(width: 8),
                      Text(label, style: sans(11, w: 600, color: done ? C.ink : C.muted)),
                    ]),
                  ),
                const SizedBox(height: 4),
                const ProgressBarX(62, height: 8),
                const SizedBox(height: 7),
                Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  Text('62% complete', style: sans(10, w: 600, color: C.mutedDark)),
                  Text('On schedule', style: sans(10, w: 700, color: C.blue)),
                ]),
              ]),
            ),
          ),
          Positioned(
            bottom: 30,
            left: 34,
            child: Row(children: [
              for (final g in [
                [0xFF3B6FD4, 0xFF0A2540],
                [0xFF86C9D6, 0xFF2F6470]
              ])
                Container(
                  width: 46,
                  height: 46,
                  margin: const EdgeInsets.only(right: 8),
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(13),
                    gradient: LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                        colors: [Color(g[0]), Color(g[1])]),
                  ),
                ),
            ]),
          ),
        ]),
      );
}

// ---------- Login ----------

class LoginScreen extends StatelessWidget {
  const LoginScreen({super.key});

  @override
  Widget build(BuildContext context) {
    void goHome() => Navigator.of(context).pushReplacementNamed('/shell');
    return Scaffold(
      body: SingleChildScrollView(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Container(
            height: 296,
            width: double.infinity,
            decoration: const BoxDecoration(
              gradient: _blueHero,
              borderRadius: BorderRadius.vertical(bottom: Radius.circular(36)),
            ),
            child: Stack(children: [
              Positioned(
                top: -50,
                right: -40,
                child: Container(width: 200, height: 200, decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0x4000B67A))),
              ),
              Positioned(
                left: 30,
                bottom: 38,
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Container(
                    width: 54,
                    height: 54,
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(16),
                      boxShadow: const [BoxShadow(color: Color(0x66000000), blurRadius: 20, offset: Offset(0, 14))],
                    ),
                    child: const Center(child: _Logo(size: 30)),
                  ),
                  const SizedBox(height: 16),
                  Text('Welcome to\nLaunchNest', style: serif(30, color: Colors.white, height: 1.1)),
                  const SizedBox(height: 8),
                  Text('Verified homes, booked directly.', style: sans(13.5, color: const Color(0xB8FFFFFF))),
                ]),
              ),
            ]),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(28, 26, 28, 36),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('MOBILE NUMBER', style: sans(12, w: 700, color: C.mutedDark, ls: .3)),
              const SizedBox(height: 9),
              Container(
                height: 58,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: C.borderInput, width: 1.5),
                ),
                child: Row(children: [
                  Text('🇮🇳 +91', style: sans(15, w: 700)),
                  Container(width: 1, height: 24, color: C.borderInput, margin: const EdgeInsets.symmetric(horizontal: 10)),
                  Expanded(
                    child: TextField(
                      keyboardType: TextInputType.phone,
                      decoration: const InputDecoration(border: InputBorder.none, hintText: '98765 43210'),
                      style: sans(16, w: 600, ls: 1),
                    ),
                  ),
                ]),
              ),
              const SizedBox(height: 14),
              PrimaryButton('Get OTP', onTap: goHome),
              const SizedBox(height: 16),
              Row(children: [
                const Expanded(child: Divider(color: Color(0xFFECEEF3))),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 8),
                  child: Text('or continue with', style: sans(11.5, color: C.muted)),
                ),
                const Expanded(child: Divider(color: Color(0xFFECEEF3))),
              ]),
              const SizedBox(height: 16),
              GestureDetector(
                onTap: goHome,
                child: Container(
                  height: 54,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: C.borderInput, width: 1.5),
                  ),
                  child: Center(
                    child: Row(mainAxisSize: MainAxisSize.min, children: [
                      Text('G', style: sans(18, w: 800, color: const Color(0xFF4285F4))),
                      const SizedBox(width: 11),
                      Text('Continue with Google', style: sans(14.5, w: 700, color: C.inkSoft)),
                    ]),
                  ),
                ),
              ),
              const SizedBox(height: 12),
              GestureDetector(
                onTap: () => Navigator.of(context).pushNamed('/builder'),
                child: Container(
                  height: 60,
                  padding: const EdgeInsets.symmetric(horizontal: 18),
                  decoration: BoxDecoration(color: C.ink, borderRadius: BorderRadius.circular(16)),
                  child: Row(children: [
                    Container(
                      width: 38,
                      height: 38,
                      decoration: BoxDecoration(color: const Color(0x1AFFFFFF), borderRadius: BorderRadius.circular(11)),
                      child: const Icon(Icons.apartment_rounded, size: 20, color: Colors.white),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text('Builder login', style: sans(14, w: 800, color: Colors.white)),
                        Text('List & manage your projects', style: sans(11, color: const Color(0x99FFFFFF))),
                      ]),
                    ),
                    const Icon(Icons.chevron_right_rounded, size: 22, color: Colors.white),
                  ]),
                ),
              ),
              const SizedBox(height: 20),
              Center(
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  const Icon(Icons.verified_user_outlined, size: 13, color: C.emerald),
                  const SizedBox(width: 6),
                  Text('Bank-grade encryption · KYC secured', style: sans(11, color: C.muted)),
                ]),
              ),
            ]),
          ),
        ]),
      ),
    );
  }
}
