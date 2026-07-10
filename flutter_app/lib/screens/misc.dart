import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data.dart';
import '../state.dart';
import '../theme.dart';
import '../widgets.dart';

// ============================ NOTIFICATIONS ============================

class NotificationsScreen extends StatelessWidget {
  const NotificationsScreen({super.key});

  static const groups = <(String, List<(String, String, String, Color, bool)>)>[
    ('Today', [
      ('Price drop', 'Vantage One 2 BHK now ₹82L — down ₹3L', 'Kharadi, Pune · 2h ago', C.emerald, true),
      ('Construction', 'Meridian Skyline hit 62% — slab 14 poured', 'Your booked project · 5h ago', C.blue, true),
      ('Visit reminder', 'Site visit Sat 11:30 AM with Priya', 'Cab pickup confirmed · 6h ago', C.amber, true),
    ]),
    ('Earlier', [
      ('New launch', 'Aurelia Heights opens for booking in Gurugram', '3,4 BHK from ₹3.1 Cr · Tue', C.purple, false),
      ('Booking', 'Token receipt for Unit 1203 is ready', 'Download from documents · Mon', C.blue, false),
      ('Offer', 'Launch week: save up to ₹4L on tokens', 'Select new launches · Sun', C.emerald, false),
    ]),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(children: [
        Container(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 8, 22, 14),
          decoration: const BoxDecoration(
            color: Color(0xF2FBFBFD),
            border: Border(bottom: BorderSide(color: Color(0x0D0B1E50))),
          ),
          child: Row(children: [
            const BackBtn(),
            const SizedBox(width: 13),
            Text('Notifications', style: serif(21)),
            const Spacer(),
            Text('Mark all read', style: sans(12, w: 700, color: C.blue)),
          ]),
        ),
        Expanded(
          child: ListView(padding: const EdgeInsets.fromLTRB(20, 16, 20, 40), children: [
            for (final (day, items) in groups) ...[
              Padding(
                padding: const EdgeInsets.fromLTRB(2, 8, 0, 11),
                child: Text(day.toUpperCase(), style: sans(11, w: 800, color: C.muted, ls: .4)),
              ),
              for (final (type, title, sub, color, unread) in items)
                Container(
                  padding: const EdgeInsets.all(14),
                  margin: const EdgeInsets.only(bottom: 10),
                  decoration: BoxDecoration(
                    color: unread ? Colors.white : const Color(0x99FFFFFF),
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: unread ? const Color(0x240A4DFF) : C.border),
                  ),
                  child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Container(
                      width: 40, height: 40,
                      decoration: BoxDecoration(color: color.withValues(alpha: .1), borderRadius: BorderRadius.circular(12)),
                      child: Center(child: Container(width: 9, height: 9, decoration: BoxDecoration(shape: BoxShape.circle, color: color))),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(type.toUpperCase(), style: sans(10, w: 800, color: color, ls: .3)),
                        const SizedBox(height: 3),
                        Text(title, style: sans(13.5, w: 800, height: 1.25)),
                        const SizedBox(height: 3),
                        Text(sub, style: sans(11.5, color: C.muted)),
                      ]),
                    ),
                    if (unread)
                      Container(
                        width: 8, height: 8, margin: const EdgeInsets.only(top: 4),
                        decoration: const BoxDecoration(shape: BoxShape.circle, color: C.blue),
                      ),
                  ]),
                ),
            ],
          ]),
        ),
      ]),
    );
  }
}

// ============================ CONSTRUCTION ============================

class ConstructionScreen extends StatelessWidget {
  const ConstructionScreen({super.key});

  static const milestones = <(String, String, String, int)>[
    ('Land clearance & RERA filing', 'Jan 2025', 'done', 0),
    ('Foundation & basement', 'Jun 2025', 'done', 0),
    ('Structure — 22 floors', 'Apr 2026', 'done', 0),
    ('Brickwork & MEP', 'In progress', 'active', 48),
    ('Finishing & interiors', 'Est. Aug 2026', 'todo', 0),
    ('Handover & possession', 'Est. Dec 2026', 'todo', 0),
  ];

  @override
  Widget build(BuildContext context) {
    final p = projectById(context.watch<AppState>().detailId);
    // possession countdown
    final now = DateTime(2026, 7, 10);
    final possession = DateTime(2026, 12, 15);
    final daysLeft = possession.difference(now).inDays;

    return Scaffold(
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        GradBox(
          p.grad,
          height: 230,
          child: Stack(children: [
            Container(
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                    begin: Alignment.topCenter, end: Alignment.bottomCenter,
                    colors: [Color(0x4D000000), Color(0x00000000), Color(0x8C000000)],
                    stops: [0, .4, 1]),
              ),
            ),
            Positioned(top: MediaQuery.of(context).padding.top + 10, left: 18, child: const BackBtn()),
            Positioned(
              bottom: 18, left: 20, right: 20,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('CONSTRUCTION UPDATES', style: sans(11, w: 700, color: const Color(0xCCFFFFFF), ls: .4)),
                const SizedBox(height: 3),
                Text(p.name, style: serif(25, color: Colors.white)),
              ]),
            ),
          ]),
        ),
        Container(
          margin: const EdgeInsets.fromLTRB(18, -30, 18, 0),
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: C.border),
            boxShadow: const [BoxShadow(color: Color(0x380A1E50), blurRadius: 20, offset: Offset(0, 14))],
          ),
          child: Column(children: [
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('Overall completion', style: sans(11, w: 600, color: C.muted)),
                Text('${p.progress}%', style: sans(30, w: 800)),
              ]),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 5),
                decoration: BoxDecoration(color: const Color(0x1A00B67A), borderRadius: BorderRadius.circular(20)),
                child: Row(children: [
                  Container(width: 6, height: 6, decoration: const BoxDecoration(shape: BoxShape.circle, color: C.emerald)),
                  const SizedBox(width: 5),
                  Text('On schedule', style: sans(11, w: 800, color: C.emeraldDark)),
                ]),
              ),
            ]),
            const SizedBox(height: 12),
            ProgressBarX(p.progress.toDouble(), height: 9),
            const SizedBox(height: 8),
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Text('Updated 2 days ago', style: sans(11, w: 600, color: C.muted)),
              Text('Possession ${p.possession}', style: sans(11, w: 600, color: C.muted)),
            ]),
          ]),
        ),
        // possession countdown
        Container(
          margin: const EdgeInsets.fromLTRB(18, 14, 18, 0),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(18),
            gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0B0F17), Color(0xFF16213E)]),
          ),
          child: Row(children: [
            const Icon(Icons.hourglass_bottom_rounded, size: 26, color: C.emeraldNeon),
            const SizedBox(width: 13),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('$daysLeft days to possession', style: sans(15, w: 800, color: Colors.white)),
                Text('Handover window opens Dec 2026', style: sans(11, color: const Color(0x8CFFFFFF))),
              ]),
            ),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 20, 20, 12),
          child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
            Text('Latest site media', style: sans(13, w: 800)),
            Text('Jul 2026', style: sans(11, color: C.muted)),
          ]),
        ),
        SizedBox(
          height: 130,
          child: ListView(scrollDirection: Axis.horizontal, padding: const EdgeInsets.symmetric(horizontal: 20), children: [
            GradBox(
              const [0xFF3B6FD4, 0xFF1D4680, 0xFF0A2540],
              width: 200, radius: BorderRadius.circular(16),
              child: Stack(children: [
                Center(
                  child: Container(
                    width: 44, height: 44,
                    decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0xE6FFFFFF)),
                    child: const Icon(Icons.play_arrow_rounded, size: 26, color: C.ink),
                  ),
                ),
                Positioned(
                  bottom: 8, left: 10,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                    decoration: BoxDecoration(color: const Color(0x66000000), borderRadius: BorderRadius.circular(12)),
                    child: Text('Drone flythrough', style: sans(10, w: 800, color: Colors.white)),
                  ),
                ),
              ]),
            ),
            const SizedBox(width: 11),
            GradBox(const [0xFF0B3D2E, 0xFF1F8A5F, 0xFF39C98A], width: 160, radius: BorderRadius.circular(16)),
            const SizedBox(width: 11),
            GradBox(const [0xFF24303A, 0xFF5F7488, 0xFF9FB2C4], width: 160, radius: BorderRadius.circular(16)),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 20, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Milestone timeline', style: sans(13, w: 800)),
            const SizedBox(height: 16),
            for (var i = 0; i < milestones.length; i++) _milestone(i),
          ]),
        ),
      ]),
    );
  }

  Widget _milestone(int i) {
    final (t, d, state, bar) = milestones[i];
    final dot = state == 'done' ? C.emerald : state == 'active' ? C.blue : const Color(0xFFD6DAE4);
    return IntrinsicHeight(
      child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Column(children: [
          Container(
            width: 16, height: 16,
            decoration: BoxDecoration(shape: BoxShape.circle, color: dot, border: Border.all(color: dot.withValues(alpha: .25), width: 4)),
          ),
          if (i < milestones.length - 1) Expanded(child: Container(width: 2, color: C.border, margin: const EdgeInsets.only(top: 2))),
        ]),
        const SizedBox(width: 14),
        Expanded(
          child: Padding(
            padding: EdgeInsets.only(bottom: i < milestones.length - 1 ? 18 : 0),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Expanded(child: Text(t, style: sans(13.5, w: 800, color: state == 'todo' ? C.muted : C.ink))),
                Text(d, style: sans(11, w: 700, color: C.muted)),
              ]),
              if (state == 'active') ...[const SizedBox(height: 9), ProgressBarX(bar.toDouble())],
            ]),
          ),
        ),
      ]),
    );
  }
}
