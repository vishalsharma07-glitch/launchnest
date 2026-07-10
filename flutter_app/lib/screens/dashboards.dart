import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state.dart';
import '../theme.dart';
import '../widgets.dart';

// ============================ BUILDER DASHBOARD ============================

class BuilderDashScreen extends StatelessWidget {
  const BuilderDashScreen({super.key});

  static const chart = [('Jan', 38), ('Feb', 52), ('Mar', 44), ('Apr', 66), ('May', 58), ('Jun', 78), ('Jul', 96)];
  static const inventory = [
    ('Tower A · 2 BHK', 12, 56, '₹1.9 Cr', 'Selling fast · 6/wk', C.mint),
    ('Tower B · 3 BHK', 28, 64, '₹2.6 Cr', 'Steady · 3/wk', Color(0x99FFFFFF)),
    ('Tower C · 4 BHK', 18, 24, '₹4.1 Cr', 'Slow · consider offer', Color(0xFFFFB86B)),
  ];
  static const funnel = [('486', 'Enquiries', Colors.white), ('124', 'Visits', C.blueLink), ('61', 'Negotiating', Color(0xFFFFB86B)), ('38', 'Booked', Color(0xFF00D492))];
  static const leads = [
    ('AK', 'Ananya Krishnan', '3 BHK Tower B · waiting 2h', 'Hot', Color(0xFFFF7A90)),
    ('RJ', 'Rohit Jain', '2 BHK Tower A · visits Sat 11 am', 'Visit', C.blueLink),
    ('SM', 'Sneha Mehta', '4 BHK Tower C · asked for price break-up', 'Negotiating', Color(0xFFFFB86B)),
    ('VP', 'Vikram Patel', '3 BHK Tower B · loan docs shared', 'Closing', Color(0xFF00D492)),
  ];

  @override
  Widget build(BuildContext context) {
    final uploads = context.watch<AppState>().uploads;
    return Scaffold(
      backgroundColor: C.bgDark,
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        Container(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 14, 22, 18),
          decoration: const BoxDecoration(
            gradient: LinearGradient(begin: Alignment(0.6, -1), end: Alignment(-0.4, 1), colors: [Color(0xFF16213E), C.bgDark]),
          ),
          child: Column(children: [
            Row(children: [
              Container(
                width: 44, height: 44,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(13),
                  gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0A2540), Color(0xFF3B6FD4)]),
                ),
                child: Center(child: Text('AD', style: sans(15, w: 800, color: Colors.white))),
              ),
              const SizedBox(width: 11),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Row(children: [
                    Text('Auric Developers', style: sans(15, w: 800, color: Colors.white)),
                    const SizedBox(width: 5),
                    const Icon(Icons.verified_rounded, size: 15, color: C.blue),
                  ]),
                  Text('RERA-registered · Selling on LaunchNest since 2021',
                      style: sans(10.5, color: const Color(0x80FFFFFF)), maxLines: 1, overflow: TextOverflow.ellipsis),
                ]),
              ),
              GestureDetector(
                onTap: () => Navigator.of(context).maybePop(),
                child: Container(
                  width: 40, height: 40,
                  decoration: BoxDecoration(color: const Color(0x12FFFFFF), borderRadius: BorderRadius.circular(12)),
                  child: const Icon(Icons.logout_rounded, size: 18, color: Colors.white),
                ),
              ),
            ]),
            const SizedBox(height: 18),
            Row(children: [
              Expanded(child: _kpi('Bookings this month', '38', '▲ 22% vs last', C.mint, hero: true)),
              const SizedBox(width: 11),
              Expanded(child: _kpi('Booking value', '₹96 Cr', '▲ 14% vs last', C.mint)),
            ]),
            const SizedBox(height: 11),
            Row(children: [
              Expanded(child: _kpi('Active leads', '214', '42 hot', const Color(0xFFFFB86B))),
              const SizedBox(width: 11),
              Expanded(child: _kpi('Site visits', '57', 'this week', const Color(0x73FFFFFF))),
            ]),
          ]),
        ),
        // escrow
        Container(
          margin: const EdgeInsets.fromLTRB(22, 14, 22, 0),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          decoration: BoxDecoration(
            color: const Color(0x1A00B67A),
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: const Color(0x4000B67A)),
          ),
          child: Row(children: [
            Container(
              width: 40, height: 40,
              decoration: BoxDecoration(color: const Color(0x3300B67A), borderRadius: BorderRadius.circular(12)),
              child: const Icon(Icons.verified_user_outlined, size: 19, color: Color(0xFF00D492)),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('₹4.2 Cr releasing from escrow', style: sans(13, w: 800, color: Colors.white)),
                const SizedBox(height: 2),
                Text('11 token payments clear on Jul 14 · zero disputes', style: sans(11, color: const Color(0x8CFFFFFF))),
              ]),
            ),
            Text('Details', style: sans(11, w: 800, color: const Color(0xFF00D492))),
          ]),
        ),
        // chart
        Container(
          margin: const EdgeInsets.fromLTRB(22, 14, 22, 0),
          child: GlassBox(
            padding: const EdgeInsets.all(16),
            radius: 18,
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text('Bookings trend', style: sans(13, w: 800, color: Colors.white)),
                Text('Last 7 months', style: sans(11, color: const Color(0x73FFFFFF))),
              ]),
              const SizedBox(height: 16),
              SizedBox(
                height: 110,
                child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
                  for (var i = 0; i < chart.length; i++) ...[
                    Expanded(
                      child: Column(mainAxisAlignment: MainAxisAlignment.end, children: [
                        Container(
                          height: chart[i].$2.toDouble(),
                          decoration: BoxDecoration(
                            color: i == chart.length - 1 ? C.blue : const Color(0x595B8CFF),
                            borderRadius: const BorderRadius.vertical(top: Radius.circular(6), bottom: Radius.circular(3)),
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text(chart[i].$1, style: sans(9, w: 700, color: const Color(0x66FFFFFF))),
                      ]),
                    ),
                    if (i < chart.length - 1) const SizedBox(width: 8),
                  ],
                ]),
              ),
            ]),
          ),
        ),
        // quick actions
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.fromLTRB(22, 14, 22, 0),
          child: Row(children: [
            GestureDetector(
              onTap: () => Navigator.of(context).pushNamed('/upload'),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 11),
                decoration: BoxDecoration(color: C.blue, borderRadius: BorderRadius.circular(14)),
                child: Row(children: [
                  const Icon(Icons.add_rounded, size: 16, color: Colors.white),
                  const SizedBox(width: 8),
                  Text('Upload project', style: sans(12.5, w: 800, color: Colors.white)),
                ]),
              ),
            ),
            for (final a in ['Manage inventory', 'Run an offer', 'Visit slots'])
              Container(
                margin: const EdgeInsets.only(left: 10),
                padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 11),
                decoration: BoxDecoration(color: const Color(0x12FFFFFF), borderRadius: BorderRadius.circular(14)),
                child: Text(a, style: sans(12.5, w: 800, color: Colors.white)),
              ),
          ]),
        ),
        // submissions
        if (uploads.isNotEmpty)
          Padding(
            padding: const EdgeInsets.fromLTRB(22, 16, 22, 0),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Your submissions', style: sans(13, w: 800, color: Colors.white)),
              const SizedBox(height: 12),
              for (final u in uploads)
                Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: GlassBox(
                    padding: const EdgeInsets.all(14),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                        Text(u.name, style: sans(14, w: 800, color: Colors.white)),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                          decoration: BoxDecoration(
                            color: u.reraStatus == 'verified' ? const Color(0x2600B67A) : const Color(0x21FFB020),
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: Text(
                            u.reraStatus == 'verified' ? 'RERA verified · in review' : 'Awaiting RERA check',
                            style: sans(10, w: 800, color: u.reraStatus == 'verified' ? const Color(0xFF00D492) : const Color(0xFFFFB86B)),
                          ),
                        ),
                      ]),
                      const SizedBox(height: 3),
                      Text('${u.area}, ${u.city} · ${u.bhk} · ${u.units} units · from ${fmt(u.price)}',
                          style: sans(11, color: const Color(0x80FFFFFF))),
                    ]),
                  ),
                ),
            ]),
          ),
        // inventory
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 16, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, crossAxisAlignment: CrossAxisAlignment.end, children: [
              Text('Live inventory · Meridian Skyline', style: sans(13, w: 800, color: Colors.white)),
              Text('58 units unsold', style: sans(11, color: const Color(0x73FFFFFF))),
            ]),
            const SizedBox(height: 12),
            for (final (tower, left, total, price, pace, paceColor) in inventory)
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: GlassBox(
                  padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 13),
                  radius: 15,
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                      Text(tower, style: sans(13, w: 800, color: Colors.white)),
                      Text('$left left of $total', style: sans(11, color: const Color(0x8CFFFFFF))),
                    ]),
                    const SizedBox(height: 9),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(5),
                      child: SizedBox(
                        height: 7,
                        child: Stack(children: [
                          Container(color: const Color(0x1AFFFFFF)),
                          FractionallySizedBox(
                            widthFactor: (total - left) / total,
                            child: Container(
                              decoration: BoxDecoration(
                                gradient: const LinearGradient(colors: [C.emerald, C.blue]),
                                borderRadius: BorderRadius.circular(5),
                              ),
                            ),
                          ),
                        ]),
                      ),
                    ),
                    const SizedBox(height: 8),
                    Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                      Text('$price avg ticket', style: sans(11, color: const Color(0x80FFFFFF))),
                      Text(pace, style: sans(11, w: 700, color: paceColor)),
                    ]),
                  ]),
                ),
              ),
          ]),
        ),
        // funnel
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 16, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Text('Lead pipeline', style: sans(13, w: 800, color: Colors.white)),
              Text('30 days', style: sans(11, color: const Color(0x73FFFFFF))),
            ]),
            const SizedBox(height: 12),
            Row(children: [
              for (var i = 0; i < funnel.length; i++) ...[
                Expanded(
                  child: GlassBox(
                    padding: const EdgeInsets.symmetric(vertical: 11),
                    radius: 14,
                    child: Column(children: [
                      Text(funnel[i].$1, style: sans(19, w: 800, color: funnel[i].$3)),
                      const SizedBox(height: 2),
                      Text(funnel[i].$2, style: sans(9.5, w: 700, color: const Color(0x80FFFFFF))),
                    ]),
                  ),
                ),
                if (i < funnel.length - 1) const SizedBox(width: 8),
              ],
            ]),
          ]),
        ),
        // needs a reply
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 16, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Text('Needs a reply', style: sans(13, w: 800, color: Colors.white)),
              Text('View all', style: sans(11, w: 700, color: C.blueLink)),
            ]),
            const SizedBox(height: 12),
            for (final (init, name, sub, stage, color) in leads)
              GestureDetector(
                onTap: () => Navigator.of(context).pushNamed('/chat'),
                child: Padding(
                  padding: const EdgeInsets.only(bottom: 9),
                  child: GlassBox(
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                    radius: 15,
                    child: Row(children: [
                      Container(
                        width: 38, height: 38,
                        decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(11)),
                        child: Center(child: Text(init, style: sans(12, w: 800, color: Colors.white))),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(name, style: sans(13.5, w: 800, color: Colors.white)),
                          Text(sub, style: sans(11, color: const Color(0x80FFFFFF)), maxLines: 1, overflow: TextOverflow.ellipsis),
                        ]),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                        decoration: BoxDecoration(color: const Color(0x14FFFFFF), borderRadius: BorderRadius.circular(20)),
                        child: Text(stage, style: sans(10.5, w: 800, color: color)),
                      ),
                    ]),
                  ),
                ),
              ),
          ]),
        ),
      ]),
    );
  }

  Widget _kpi(String k, String v, String s, Color sc, {bool hero = false}) => Container(
        padding: const EdgeInsets.all(15),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(18),
          color: hero ? null : C.w06,
          border: hero ? null : Border.all(color: const Color(0x14FFFFFF)),
          gradient: hero
              ? const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0A4DFF), Color(0xFF0833B0)])
              : null,
        ),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(k, style: sans(11, color: const Color(0x99FFFFFF))),
          const SizedBox(height: 5),
          Text(v, style: sans(27, w: 800, color: Colors.white)),
          const SizedBox(height: 2),
          Text(s, style: sans(11, w: 700, color: sc)),
        ]),
      );
}

// ============================ ADMIN DASHBOARD ============================

class AdminDashScreen extends StatelessWidget {
  const AdminDashScreen({super.key});

  static const builders = [
    ('GH', 'Greenline Habitats', 'Pune · RERA + GST + PAN submitted', Color(0xFF2F6470)),
    ('OM', 'Omkara Estates', 'Hyderabad · RERA + PAN submitted', Color(0xFF574B7A)),
    ('NB', 'Nirvaan Buildcon', 'Mumbai · RERA + GST + PAN submitted', Color(0xFF8A5530)),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: C.bgDark,
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        Container(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 14, 22, 16),
          decoration: const BoxDecoration(
            gradient: LinearGradient(begin: Alignment(-0.6, -1), end: Alignment(0.2, 1), colors: [Color(0xFF1A1230), C.bgDark]),
          ),
          child: Column(children: [
            Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Row(children: [
                    Container(width: 9, height: 9, decoration: const BoxDecoration(shape: BoxShape.circle, color: C.red)),
                    const SizedBox(width: 7),
                    Text('ADMIN CONSOLE', style: sans(11, w: 800, color: C.redSoft, ls: .5)),
                  ]),
                  const SizedBox(height: 4),
                  Text('Platform control', style: serif(24, color: Colors.white)),
                ]),
              ),
              GestureDetector(
                onTap: () => Navigator.of(context).maybePop(),
                child: Container(
                  width: 40, height: 40,
                  decoration: BoxDecoration(color: const Color(0x12FFFFFF), borderRadius: BorderRadius.circular(12)),
                  child: const Icon(Icons.logout_rounded, size: 18, color: Colors.white),
                ),
              ),
            ]),
            const SizedBox(height: 18),
            Row(children: [
              for (final (v, label, color) in [('7', 'Pending builders', Colors.white), ('23', 'RERA to verify', Colors.white), ('4', 'Open disputes', C.redSoft)]) ...[
                Expanded(
                  child: GlassBox(
                    padding: const EdgeInsets.all(13),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(v, style: sans(22, w: 800, color: color)),
                      const SizedBox(height: 2),
                      Text(label, style: sans(10, color: const Color(0x8CFFFFFF))),
                    ]),
                  ),
                ),
                if (label != 'Open disputes') const SizedBox(width: 10),
              ],
            ]),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 16, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Text('Builder approvals', style: sans(13, w: 800, color: Colors.white)),
              Text('7 pending', style: sans(11, w: 700, color: C.blueLink)),
            ]),
            const SizedBox(height: 12),
            for (final (init, name, sub, color) in builders)
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: GlassBox(
                  padding: const EdgeInsets.all(14),
                  child: Column(children: [
                    Row(children: [
                      Container(
                        width: 40, height: 40,
                        decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(12)),
                        child: Center(child: Text(init, style: sans(13, w: 800, color: Colors.white))),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(name, style: sans(14, w: 800, color: Colors.white)),
                          Text(sub, style: sans(11, color: const Color(0x80FFFFFF))),
                        ]),
                      ),
                    ]),
                    const SizedBox(height: 12),
                    Row(children: [
                      Expanded(
                        child: Container(
                          height: 40,
                          decoration: BoxDecoration(color: C.emerald, borderRadius: BorderRadius.circular(12)),
                          child: Center(
                            child: Row(mainAxisSize: MainAxisSize.min, children: [
                              const Icon(Icons.check_rounded, size: 15, color: Colors.white),
                              const SizedBox(width: 5),
                              Text('Approve', style: sans(12.5, w: 800, color: Colors.white)),
                            ]),
                          ),
                        ),
                      ),
                      const SizedBox(width: 9),
                      Expanded(
                        child: Container(
                          height: 40,
                          decoration: BoxDecoration(color: const Color(0x14FFFFFF), borderRadius: BorderRadius.circular(12)),
                          child: Center(child: Text('Review docs', style: sans(12.5, w: 800, color: Colors.white))),
                        ),
                      ),
                    ]),
                  ]),
                ),
              ),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 6, 22, 0),
          child: Column(children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(18),
                gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0A4DFF), Color(0xFF0833B0)]),
              ),
              child: Row(children: [
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text('Commission this month', style: sans(11, color: const Color(0xB3FFFFFF))),
                    const SizedBox(height: 4),
                    Text('₹1.84 Cr', style: sans(26, w: 800, color: Colors.white)),
                  ]),
                ),
                const Icon(Icons.trending_up_rounded, size: 36, color: C.mint),
              ]),
            ),
            const SizedBox(height: 11),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
              decoration: BoxDecoration(
                color: const Color(0x1AFF4D6D),
                borderRadius: BorderRadius.circular(18),
                border: Border.all(color: const Color(0x33FF4D6D)),
              ),
              child: Row(children: [
                Container(
                  width: 40, height: 40,
                  decoration: BoxDecoration(color: const Color(0x2EFF4D6D), borderRadius: BorderRadius.circular(12)),
                  child: const Icon(Icons.warning_amber_rounded, size: 20, color: C.redSoft),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text('4 open disputes', style: sans(13.5, w: 800, color: Colors.white)),
                    Text('2 need escalation review', style: sans(11, color: const Color(0x8CFFFFFF))),
                  ]),
                ),
                const Icon(Icons.chevron_right_rounded, size: 22, color: Colors.white),
              ]),
            ),
          ]),
        ),
      ]),
    );
  }
}
