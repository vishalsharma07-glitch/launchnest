import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data.dart';
import '../state.dart';
import '../theme.dart';
import '../widgets.dart';

class PropertyScreen extends StatefulWidget {
  const PropertyScreen({super.key});
  @override
  State<PropertyScreen> createState() => _PropertyScreenState();
}

class _PropertyScreenState extends State<PropertyScreen> {
  int img = 0;
  int tab = 0;
  static const tabs = ['Overview', 'Floor plans', 'Amenities', 'Location'];

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final p = projectById(app.detailId);
    final saved = app.savedIds.contains(p.id);
    final emi = emiCalc(p.price * .8, 8.5, 20);
    final pad = MediaQuery.of(context).padding.top;

    return Scaffold(
      body: Stack(children: [
        ListView(padding: const EdgeInsets.only(bottom: 110), children: [
          GradBox(
            p.grad,
            height: 368,
            child: Stack(children: [
              Container(
                decoration: const BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.topCenter, end: Alignment.bottomCenter,
                    colors: [Color(0x52000000), Color(0x00000000), Color(0x00000000), Color(0x57000000)],
                    stops: [0, .26, .6, 1],
                  ),
                ),
              ),
              Positioned(
                top: pad + 10, left: 18, right: 18,
                child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  _round(Icons.arrow_back_ios_new_rounded, () => Navigator.of(context).maybePop()),
                  Row(children: [
                    _round(saved ? Icons.favorite_rounded : Icons.favorite_outline_rounded, () => app.toggleSave(p.id),
                        color: saved ? C.red : C.ink),
                    const SizedBox(width: 9),
                    _round(Icons.ios_share_rounded, () {}),
                  ]),
                ]),
              ),
              const Positioned(bottom: 62, left: 18, child: ReraBadge(label: 'RERA Verified Project')),
              Positioned(
                bottom: 24, left: 0, right: 0,
                child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                  for (var i = 0; i < 4; i++)
                    Container(
                      width: i == img ? 22 : 6, height: 6,
                      margin: const EdgeInsets.symmetric(horizontal: 3),
                      decoration: BoxDecoration(
                        color: i == img ? Colors.white : const Color(0x80FFFFFF),
                        borderRadius: BorderRadius.circular(4),
                      ),
                    ),
                ]),
              ),
            ]),
          ),
          // thumb strip
          SizedBox(
            height: 66,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.fromLTRB(18, 14, 18, 0),
              itemCount: 4,
              separatorBuilder: (_, __) => const SizedBox(width: 9),
              itemBuilder: (_, i) => GestureDetector(
                onTap: () => setState(() => img = i),
                child: Opacity(
                  opacity: i == img ? 1 : .55,
                  child: Container(
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(11),
                      border: Border.all(color: i == img ? C.blue : Colors.transparent, width: 2),
                    ),
                    child: GradBox(p.grad, width: 62, height: 52, radius: BorderRadius.circular(9)),
                  ),
                ),
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 18, 20, 8),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(p.name, style: serif(27, height: 1.1)),
                    const SizedBox(height: 6),
                    Row(children: [
                      const Icon(Icons.place_outlined, size: 14, color: C.muted),
                      const SizedBox(width: 5),
                      Text('${p.area}, ${p.city}', style: sans(13, color: C.mutedDark)),
                    ]),
                  ]),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: BoxDecoration(color: C.ink, borderRadius: BorderRadius.circular(11)),
                  child: Row(children: [
                    const Icon(Icons.star_rounded, size: 14, color: C.gold),
                    const SizedBox(width: 4),
                    Text('${p.rating}', style: sans(13, w: 800, color: Colors.white)),
                  ]),
                ),
              ]),
              const SizedBox(height: 13),
              Row(children: [
                _chip(p.status, statusBg(p.status), statusColor(p.status)),
                const SizedBox(width: 7),
                _chip(p.bhk, C.chipBg, C.slate),
                const SizedBox(width: 7),
                _chip('${p.roi}% est. ROI', const Color(0x1A00B67A), C.emeraldDark),
              ]),
            ]),
          ),
          // price card
          Container(
            margin: const EdgeInsets.fromLTRB(20, 12, 20, 0),
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(20),
              gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0B0F17), Color(0xFF16213E)]),
            ),
            child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('Starting price', style: sans(11, w: 600, color: const Color(0x99FFFFFF))),
                  const SizedBox(height: 3),
                  Text(fmt(p.price), style: sans(26, w: 800, color: Colors.white, ls: -.5)),
                  const SizedBox(height: 2),
                  Text('Direct builder price · 0% brokerage', style: sans(11, color: const Color(0x8CFFFFFF))),
                ]),
              ),
              GestureDetector(
                onTap: () => Navigator.of(context).pushNamed('/loan'),
                child: Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
                  Text('EMI from', style: sans(11, color: const Color(0x99FFFFFF))),
                  Text('₹${fmtC(emi)}/mo', style: sans(15, w: 800, color: C.emeraldNeon)),
                  Text('Check eligibility', style: sans(10, w: 700, color: C.blueLink).copyWith(decoration: TextDecoration.underline, decorationColor: C.blueLink)),
                ]),
              ),
            ]),
          ),
          // tabs
          Container(
            margin: const EdgeInsets.only(top: 20),
            decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: C.border))),
            child: Row(children: [
              const SizedBox(width: 20),
              for (var i = 0; i < tabs.length; i++)
                GestureDetector(
                  onTap: () => setState(() => tab = i),
                  child: Container(
                    padding: const EdgeInsets.only(bottom: 11),
                    margin: const EdgeInsets.only(right: 22),
                    decoration: BoxDecoration(
                      border: Border(bottom: BorderSide(color: i == tab ? C.blue : Colors.transparent, width: 2.5)),
                    ),
                    child: Text(tabs[i], style: sans(13.5, w: 700, color: i == tab ? C.blue : C.muted)),
                  ),
                ),
            ]),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 18, 20, 0),
            child: [_overview(p), _plans(p), _amenities(p), _location()][tab],
          ),
          // construction tracker
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 22, 20, 0),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text('Construction progress', style: sans(13, w: 800)),
                GestureDetector(
                  onTap: () => Navigator.of(context).pushNamed('/construction'),
                  child: Text('Live updates →', style: sans(12, w: 700, color: C.blue)),
                ),
              ]),
              const SizedBox(height: 13),
              CardBox(
                radius: 18,
                padding: const EdgeInsets.all(16),
                child: Column(children: [
                  Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                    Text('${p.progress}%', style: sans(24, w: 800)),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(color: const Color(0x1A00B67A), borderRadius: BorderRadius.circular(20)),
                      child: Row(children: [
                        Container(width: 6, height: 6, decoration: const BoxDecoration(shape: BoxShape.circle, color: C.emerald)),
                        const SizedBox(width: 5),
                        Text('On schedule', style: sans(11, w: 800, color: C.emeraldDark)),
                      ]),
                    ),
                  ]),
                  const SizedBox(height: 11),
                  ProgressBarX(p.progress.toDouble(), height: 9),
                  const SizedBox(height: 8),
                  Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                    Text('Structure complete', style: sans(11, w: 600, color: C.muted)),
                    Text('Possession ${p.possession}', style: sans(11, w: 600, color: C.muted)),
                  ]),
                ]),
              ),
            ]),
          ),
          // documents
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 18, 20, 0),
            child: Column(children: [
              _doc(Icons.description_outlined, const Color(0x1AE08A2B), C.amber, 'Project brochure', 'PDF · 8.2 MB',
                  const Icon(Icons.download_rounded, size: 18, color: C.blue)),
              const SizedBox(height: 9),
              _doc(Icons.verified_user_outlined, const Color(0x1A00B67A), C.emerald, 'RERA certificate', 'Verified · ${p.rera}',
                  const Icon(Icons.arrow_forward_rounded, size: 18, color: C.blue)),
            ]),
          ),
        ]),
        // sticky CTA
        Positioned(
          left: 0, right: 0, bottom: 0,
          child: Container(
            padding: const EdgeInsets.fromLTRB(18, 12, 18, 14),
            color: const Color(0xF5FBFBFD),
            child: Row(children: [
              Expanded(
                child: GestureDetector(
                  onTap: () => Navigator.of(context).pushNamed('/shell'),
                  child: Container(
                    height: 54,
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: C.blue, width: 1.5),
                    ),
                    child: Center(
                      child: Row(mainAxisSize: MainAxisSize.min, children: [
                        const Icon(Icons.calendar_today_outlined, size: 17, color: C.blue),
                        const SizedBox(width: 7),
                        Text('Site Visit', style: sans(14, w: 800, color: C.blue)),
                      ]),
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 11),
              Expanded(
                flex: 13,
                child: SizedBox(
                  height: 54,
                  child: PrimaryButton('Reserve Flat', icon: Icons.arrow_forward_rounded, height: 54,
                      onTap: () => Navigator.of(context).pushNamed('/units')),
                ),
              ),
            ]),
          ),
        ),
      ]),
    );
  }

  Widget _round(IconData ic, VoidCallback onTap, {Color color = C.ink}) => GestureDetector(
        onTap: onTap,
        child: Container(
          width: 42, height: 42,
          decoration: BoxDecoration(color: const Color(0xEBFFFFFF), borderRadius: BorderRadius.circular(13)),
          child: Icon(ic, size: 19, color: color),
        ),
      );

  Widget _chip(String t, Color bg, Color fg) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
        decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(10)),
        child: Text(t, style: sans(11.5, w: 800, color: fg)),
      );

  Widget _doc(IconData ic, Color bg, Color fg, String title, String sub, Widget trail) => CardBox(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 13),
        child: Row(children: [
          Container(
            width: 38, height: 38,
            decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(11)),
            child: Icon(ic, size: 19, color: fg),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(title, style: sans(13, w: 800)),
              Text(sub, style: sans(11, color: C.muted)),
            ]),
          ),
          trail,
        ]),
      );

  Widget _overview(Project p) => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(
          '${p.name} by ${p.builder} is a ${p.status.toLowerCase()} development in ${p.area}, offering ${p.bhk} residences with resort-grade amenities and excellent connectivity. Possession by ${p.possession}.',
          style: sans(14, color: C.slate, height: 1.6),
        ),
        const SizedBox(height: 16),
        Wrap(spacing: 11, runSpacing: 11, children: [
          for (final (k, v) in [
            ('Possession', p.possession),
            ('Configurations', p.bhk),
            ('RERA ID', p.rera),
            ('Reviews', '${p.reviews} verified')
          ])
            SizedBox(
              width: (MediaQuery.of(context).size.width - 51) / 2,
              child: CardBox(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 13),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(k, style: sans(11, w: 600, color: C.muted)),
                  const SizedBox(height: 3),
                  Text(v, style: sans(k == 'RERA ID' ? 13 : 15, w: 800)),
                ]),
              ),
            ),
        ]),
        const SizedBox(height: 22),
        Text('Builder details', style: sans(13, w: 800)),
        const SizedBox(height: 11),
        GestureDetector(
          onTap: () => Navigator.of(context).pushNamed('/builder'),
          child: CardBox(
            radius: 18,
            child: Row(children: [
              Container(
                width: 50, height: 50,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(14),
                  gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0A2540), Color(0xFF3B6FD4)]),
                ),
              ),
              const SizedBox(width: 13),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Row(children: [
                    Text(p.builder, style: sans(14.5, w: 800)),
                    const SizedBox(width: 6),
                    const Icon(Icons.verified_rounded, size: 15, color: C.blue),
                  ]),
                  const SizedBox(height: 2),
                  Text('Verified builder · 18 projects · ★ 4.7', style: sans(11.5, color: C.muted)),
                ]),
              ),
              const Icon(Icons.chevron_right_rounded, size: 20, color: C.muted),
            ]),
          ),
        ),
        const SizedBox(height: 14),
        Row(children: [
          for (final (label, fg, bg, ic) in [
            ('RERA\nVerified', C.emeraldDark, const Color(0x1200B67A), Icons.verified_user_outlined),
            ('Clear\nTitle', C.blue, const Color(0x0F0A4DFF), Icons.description_outlined),
            ('Bank\nApproved', C.purple, const Color(0x0F6C47B6), Icons.account_balance_outlined),
          ]) ...[
            Expanded(
              child: Container(
                padding: const EdgeInsets.symmetric(vertical: 14),
                decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(15)),
                child: Column(children: [
                  Icon(ic, size: 22, color: fg),
                  const SizedBox(height: 6),
                  Text(label, textAlign: TextAlign.center, style: sans(10.5, w: 700, color: fg)),
                ]),
              ),
            ),
            if (label != 'Bank\nApproved') const SizedBox(width: 10),
          ],
        ]),
      ]);

  Widget _plans(Project p) => Column(children: [
        for (final (t, a, pr) in [
          ('2 BHK Premier', '742 sq ft', fmt(p.price)),
          ('3 BHK Sky Suite', '1,108 sq ft', fmt(p.price * 1.45)),
          ('4 BHK Penthouse', '1,764 sq ft', fmt(p.price * 2.2)),
        ])
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: CardBox(
              radius: 18,
              padding: const EdgeInsets.all(13),
              child: Row(children: [
                Container(
                  width: 74, height: 74,
                  decoration: BoxDecoration(color: C.chipBg, borderRadius: BorderRadius.circular(13)),
                  child: const Icon(Icons.grid_on_rounded, size: 32, color: C.muted),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(t, style: sans(15, w: 800)),
                    const SizedBox(height: 2),
                    Text('$a carpet area', style: sans(12, color: C.muted)),
                    const SizedBox(height: 8),
                    Text(pr, style: sans(15, w: 800, color: C.blue)),
                  ]),
                ),
                GestureDetector(
                  onTap: () => Navigator.of(context).pushNamed('/units'),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 8),
                    decoration: BoxDecoration(color: C.ink, borderRadius: BorderRadius.circular(11)),
                    child: Text('View units', style: sans(11.5, w: 800, color: Colors.white)),
                  ),
                ),
              ]),
            ),
          ),
        GestureDetector(
          onTap: () => Navigator.of(context).pushNamed('/units'),
          child: Container(
            width: double.infinity,
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(15),
              border: Border.all(color: const Color(0xFFC9D0E0), width: 1.5),
            ),
            child: Center(child: Text('View interactive availability →', style: sans(13, w: 800, color: C.blue))),
          ),
        ),
      ]);

  Widget _amenities(Project p) {
    const tints = [
      (Color(0x140A4DFF), C.blue),
      (Color(0x1A00B67A), C.emerald),
      (Color(0x176C47B6), C.purple),
      (Color(0x1CE08A2B), C.amber),
    ];
    return Wrap(spacing: 11, runSpacing: 11, children: [
      for (var i = 0; i < p.amenities.length; i++)
        SizedBox(
          width: (MediaQuery.of(context).size.width - 51) / 2,
          child: CardBox(
            padding: const EdgeInsets.all(13),
            radius: 14,
            child: Row(children: [
              Container(
                width: 30, height: 30,
                decoration: BoxDecoration(color: tints[i % 4].$1, borderRadius: BorderRadius.circular(9)),
                child: Center(
                  child: Container(width: 8, height: 8, decoration: BoxDecoration(shape: BoxShape.circle, color: tints[i % 4].$2)),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(child: Text(p.amenities[i], style: sans(12.5, w: 700, color: C.inkSoft))),
            ]),
          ),
        ),
    ]);
  }

  Widget _location() => Column(children: [
        Container(
          height: 200,
          decoration: BoxDecoration(
            color: const Color(0xFFE3EBF5),
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: C.borderInput),
          ),
          child: const Center(child: Icon(Icons.place_rounded, size: 40, color: C.blue)),
        ),
        const SizedBox(height: 14),
        for (final (k, v) in [('Metro station', '1.2 km'), ('International school', '2.8 km'), ('Tech park', '4.5 km')])
          Padding(
            padding: const EdgeInsets.only(bottom: 9),
            child: CardBox(
              padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 11),
              radius: 13,
              child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text(k, style: sans(12.5, w: 600, color: C.slate)),
                Text(v, style: sans(12.5, w: 800)),
              ]),
            ),
          ),
      ]);
}
