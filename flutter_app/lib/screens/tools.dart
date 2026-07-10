import 'package:flutter/material.dart';
import '../theme.dart';
import '../widgets.dart';

// ============================ EMI vs RENT ============================

class EmiRentScreen extends StatefulWidget {
  const EmiRentScreen({super.key});
  @override
  State<EmiRentScreen> createState() => _EmiRentScreenState();
}

class _EmiRentScreenState extends State<EmiRentScreen> {
  double rent = 45000;
  double budget = 12000000;
  int tenure = 20;

  @override
  Widget build(BuildContext context) {
    final emi = emiCalc(budget * .8, 8.5, tenure); // 80% LTV
    final diff = emi - rent;
    final rentIn10y = rent * 12 * 10 * 1.35; // ~7% annual rent escalation, rough
    final equityIn10y = budget * .32; // principal repaid in first 10y at 8.5/20y, rough

    return Scaffold(
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        Padding(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 8, 22, 14),
          child: Row(children: [
            const BackBtn(),
            const SizedBox(width: 13),
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('EMI vs Rent', style: serif(21)),
              Text('Is buying already cheaper than renting?', style: sans(11.5, color: C.muted)),
            ]),
          ]),
        ),
        // verdict card
        Container(
          margin: const EdgeInsets.symmetric(horizontal: 20),
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(22),
            gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF04130D), Color(0xFF0B3D2E)]),
          ),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(
              diff <= 0 ? 'Buying is already cheaper' : 'Owning costs ₹${fmtC(diff)}/mo more',
              style: serif(22, color: Colors.white),
            ),
            const SizedBox(height: 6),
            Text(
              diff <= 0
                  ? 'Your EMI would be below your current rent.'
                  : 'But every EMI builds equity — rent builds none.',
              style: sans(12.5, color: const Color(0xB3FFFFFF)),
            ),
            const SizedBox(height: 16),
            Row(children: [
              Expanded(child: _big('Your rent', '₹${fmtC(rent)}/mo', C.redSoft)),
              const SizedBox(width: 11),
              Expanded(child: _big('EMI on ${fmt(budget)}', '₹${fmtC(emi)}/mo', C.emeraldNeon)),
            ]),
            const SizedBox(height: 14),
            Container(
              padding: const EdgeInsets.all(13),
              decoration: BoxDecoration(color: const Color(0x14FFFFFF), borderRadius: BorderRadius.circular(14)),
              child: Column(children: [
                _line('Rent paid over 10 years (with hikes)', '−${fmt(rentIn10y)}', C.redSoft),
                const SizedBox(height: 8),
                _line('Home equity built in 10 years', '+${fmt(equityIn10y)}', C.emeraldNeon),
              ]),
            ),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 22, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            _sliderRow('Current monthly rent', '₹${fmtC(rent)}', rent, 10000, 200000, (v) => setState(() => rent = (v / 1000).round() * 1000)),
            const SizedBox(height: 12),
            _sliderRow('Home budget', fmt(budget), budget, 3000000, 50000000, (v) => setState(() => budget = (v / 500000).round() * 500000)),
            const SizedBox(height: 16),
            Text('Loan tenure', style: sans(13, w: 800)),
            const SizedBox(height: 12),
            Row(children: [
              for (final t in [10, 15, 20, 25, 30]) ...[
                Expanded(
                  child: GestureDetector(
                    onTap: () => setState(() => tenure = t),
                    child: Container(
                      height: 42,
                      decoration: BoxDecoration(
                        color: t == tenure ? C.blue : Colors.white,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: t == tenure ? C.blue : C.borderInput, width: 1.5),
                      ),
                      child: Center(child: Text('${t}y', style: sans(12.5, w: 800, color: t == tenure ? Colors.white : C.slate))),
                    ),
                  ),
                ),
                if (t != 30) const SizedBox(width: 8),
              ],
            ]),
            const SizedBox(height: 20),
            PrimaryButton('See homes in this budget', icon: Icons.arrow_forward_rounded,
                onTap: () => Navigator.of(context).pushReplacementNamed('/shell')),
            const SizedBox(height: 10),
            Center(child: Text('Assumes 80% loan at 8.5% · 7% annual rent escalation', style: sans(10.5, color: C.faint))),
          ]),
        ),
      ]),
    );
  }

  Widget _big(String k, String v, Color c) => Container(
        padding: const EdgeInsets.all(13),
        decoration: BoxDecoration(color: const Color(0x14FFFFFF), borderRadius: BorderRadius.circular(14)),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(k, style: sans(10.5, color: const Color(0x99FFFFFF))),
          const SizedBox(height: 4),
          Text(v, style: sans(16, w: 800, color: c)),
        ]),
      );

  Widget _line(String k, String v, Color c) => Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
        Expanded(child: Text(k, style: sans(11.5, color: const Color(0x99FFFFFF)))),
        Text(v, style: sans(12.5, w: 800, color: c)),
      ]);

  Widget _sliderRow(String label, String value, double v, double min, double max, ValueChanged<double> onChanged) =>
      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
          Text(label, style: sans(13, w: 800)),
          Text(value, style: sans(16, w: 800, color: C.blue)),
        ]),
        SliderTheme(
          data: SliderThemeData(
            activeTrackColor: C.blue,
            inactiveTrackColor: C.borderInput,
            thumbColor: Colors.white,
            overlayShape: SliderComponentShape.noOverlay,
            trackHeight: 6,
          ),
          child: Slider(value: v, min: min, max: max, onChanged: onChanged),
        ),
      ]);
}

// ============================ AREA INSIGHTS ============================

class InsightsScreen extends StatefulWidget {
  const InsightsScreen({super.key});
  @override
  State<InsightsScreen> createState() => _InsightsScreenState();
}

class _InsightsScreenState extends State<InsightsScreen> {
  String area = 'Worli';
  static const areas = <String, (int, double, double, List<double>)>{
    // psf now, 1y growth %, rental yield %, 5y psf trend (indexed)
    'Worli': (52000, 8.4, 2.8, [.62, .70, .78, .88, 1.0]),
    'Kharadi': (11200, 12.1, 3.9, [.55, .64, .74, .87, 1.0]),
    'Whitefield': (9800, 9.6, 4.1, [.60, .68, .77, .89, 1.0]),
    'Kokapet': (8900, 14.2, 3.6, [.48, .58, .70, .86, 1.0]),
    'Golf Course Ext': (16500, 11.3, 3.1, [.56, .66, .76, .88, 1.0]),
  };

  @override
  Widget build(BuildContext context) {
    final (psf, growth, yield_, trend) = areas[area]!;
    return Scaffold(
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        Padding(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 8, 22, 14),
          child: Row(children: [
            const BackBtn(),
            const SizedBox(width: 13),
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Area insights', style: serif(21)),
              Text('Price trends & rental yields by micro-market', style: sans(11.5, color: C.muted)),
            ]),
          ]),
        ),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.fromLTRB(22, 0, 22, 4),
          child: Row(children: [
            for (final a in areas.keys)
              Padding(
                padding: const EdgeInsets.only(right: 8),
                child: Chip2(a, a == area, () => setState(() => area = a)),
              ),
          ]),
        ),
        // stat tiles
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
          child: Row(children: [
            Expanded(child: _tile('Avg price / sq ft', '₹${fmtC(psf)}', C.ink)),
            const SizedBox(width: 11),
            Expanded(child: _tile('1-year growth', '▲ $growth%', C.emeraldDark)),
            const SizedBox(width: 11),
            Expanded(child: _tile('Rental yield', '$yield_%', C.blue)),
          ]),
        ),
        // trend chart
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
          child: CardBox(
            radius: 20,
            padding: const EdgeInsets.all(16),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text('5-year price trend · $area', style: sans(13, w: 800)),
                Text('₹/sq ft', style: sans(10.5, color: C.muted)),
              ]),
              const SizedBox(height: 16),
              SizedBox(
                height: 130,
                child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
                  for (var i = 0; i < trend.length; i++) ...[
                    Expanded(
                      child: Column(mainAxisAlignment: MainAxisAlignment.end, children: [
                        Text('₹${(psf * trend[i] / 1000).toStringAsFixed(1)}k', style: sans(9, w: 700, color: C.muted)),
                        const SizedBox(height: 4),
                        Container(
                          height: 90 * trend[i],
                          decoration: BoxDecoration(
                            gradient: LinearGradient(
                              begin: Alignment.bottomCenter, end: Alignment.topCenter,
                              colors: [C.blue.withValues(alpha: .25), i == trend.length - 1 ? C.blue : C.blue.withValues(alpha: .55)],
                            ),
                            borderRadius: const BorderRadius.vertical(top: Radius.circular(6)),
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text('${2022 + i}', style: sans(9, w: 700, color: C.faint)),
                      ]),
                    ),
                    if (i < trend.length - 1) const SizedBox(width: 8),
                  ],
                ]),
              ),
            ]),
          ),
        ),
        // infra catalysts
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 18, 20, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Growth catalysts', style: sans(13, w: 800)),
            const SizedBox(height: 12),
            for (final (ic, t, s, c) in [
              (Icons.train_outlined, 'Metro line extension', 'New station 800m away · opens 2027', C.blue),
              (Icons.business_outlined, 'IT corridor expansion', '2.4M sq ft office space under construction', C.emerald),
              (Icons.local_hospital_outlined, 'Social infrastructure', '3 schools + multispeciality hospital planned', C.purple),
            ])
              Padding(
                padding: const EdgeInsets.only(bottom: 9),
                child: CardBox(
                  child: Row(children: [
                    Container(
                      width: 40, height: 40,
                      decoration: BoxDecoration(color: c.withValues(alpha: .1), borderRadius: BorderRadius.circular(12)),
                      child: Icon(ic, size: 20, color: c),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(t, style: sans(13.5, w: 800)),
                        const SizedBox(height: 1),
                        Text(s, style: sans(11, color: C.muted)),
                      ]),
                    ),
                  ]),
                ),
              ),
            const SizedBox(height: 8),
            Center(child: Text('Illustrative data — production pulls from registry transactions', style: sans(10.5, color: C.faint))),
          ]),
        ),
      ]),
    );
  }

  Widget _tile(String k, String v, Color c) => CardBox(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 13),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(k, style: sans(10, w: 600, color: C.muted)),
          const SizedBox(height: 4),
          Text(v, style: sans(15, w: 800, color: c)),
        ]),
      );
}

// ============================ ESCROW TRACKER ============================

class EscrowScreen extends StatelessWidget {
  const EscrowScreen({super.key});

  static const events = <(String, String, String, String)>[
    // title, sub, date, state: done|active|todo
    ('Token paid → RERA escrow', '₹9,45,000 · UPI · receipt #LN-48217', 'Jul 2, 2026', 'done'),
    ('Escrow confirmation', 'Kotak Bank escrow a/c ...8841 credited', 'Jul 3, 2026', 'done'),
    ('Agreement signing', '10% due at agreement · ₹18,90,000', 'Due Jul 24, 2026', 'active'),
    ('Slab-linked instalment 1', '15% on 70% structure completion', 'Est. Oct 2026', 'todo'),
    ('Slab-linked instalment 2', '15% on finishing start', 'Est. Feb 2027', 'todo'),
    ('Possession payment', 'Balance at registration & handover', 'Est. Dec 2026', 'todo'),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        Padding(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 8, 22, 14),
          child: Row(children: [
            const BackBtn(),
            const SizedBox(width: 13),
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Escrow tracker', style: serif(21)),
              Text('Meridian Skyline · Unit 1203', style: sans(11.5, color: C.muted)),
            ]),
          ]),
        ),
        Container(
          margin: const EdgeInsets.symmetric(horizontal: 20),
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(22),
            gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF04130D), Color(0xFF0B3D2E)]),
          ),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              const Icon(Icons.verified_user_outlined, size: 18, color: C.emeraldNeon),
              const SizedBox(width: 8),
              Text('Your money sits in a RERA escrow', style: sans(13, w: 800, color: Colors.white)),
            ]),
            const SizedBox(height: 6),
            Text('The builder can only withdraw against certified construction progress — that\'s the law.',
                style: sans(11.5, color: const Color(0xA6FFFFFF), height: 1.4)),
            const SizedBox(height: 16),
            Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('Paid so far', style: sans(10.5, color: const Color(0x99FFFFFF))),
                  Text('₹9.45 L', style: sans(22, w: 800, color: Colors.white)),
                ]),
              ),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('Next due', style: sans(10.5, color: const Color(0x99FFFFFF))),
                  Text('₹18.9 L', style: sans(22, w: 800, color: C.emeraldNeon)),
                ]),
              ),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('Of total', style: sans(10.5, color: const Color(0x99FFFFFF))),
                  Text('₹2.19 Cr', style: sans(22, w: 800, color: Colors.white)),
                ]),
              ),
            ]),
            const SizedBox(height: 12),
            const ProgressBarX(4.3, height: 8, track: Color(0x1FFFFFFF)),
            const SizedBox(height: 6),
            Text('4.3% of total consideration paid', style: sans(10.5, color: const Color(0x80FFFFFF))),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 22, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Payment schedule', style: sans(13, w: 800)),
            const SizedBox(height: 16),
            for (var i = 0; i < events.length; i++) _event(i),
          ]),
        ),
      ]),
    );
  }

  Widget _event(int i) {
    final (t, s, d, state) = events[i];
    final dot = state == 'done' ? C.emerald : state == 'active' ? C.blue : const Color(0xFFD6DAE4);
    return IntrinsicHeight(
      child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Column(children: [
          Container(
            width: 16, height: 16,
            decoration: BoxDecoration(shape: BoxShape.circle, color: dot, border: Border.all(color: dot.withValues(alpha: .25), width: 4)),
          ),
          if (i < events.length - 1) Expanded(child: Container(width: 2, color: C.border, margin: const EdgeInsets.only(top: 2))),
        ]),
        const SizedBox(width: 14),
        Expanded(
          child: Padding(
            padding: EdgeInsets.only(bottom: i < events.length - 1 ? 16 : 0),
            child: Container(
              padding: const EdgeInsets.all(13),
              decoration: BoxDecoration(
                color: state == 'active' ? const Color(0x0F0A4DFF) : Colors.white,
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: state == 'active' ? const Color(0x330A4DFF) : C.border),
              ),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  Expanded(child: Text(t, style: sans(13, w: 800, color: state == 'todo' ? C.muted : C.ink))),
                  Text(d, style: sans(10.5, w: 700, color: state == 'active' ? C.blue : C.muted)),
                ]),
                const SizedBox(height: 3),
                Text(s, style: sans(11.5, color: C.mutedDark)),
                if (state == 'active') ...[
                  const SizedBox(height: 10),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                    decoration: BoxDecoration(color: C.blue, borderRadius: BorderRadius.circular(10)),
                    child: Text('Pay now', style: sans(11.5, w: 800, color: Colors.white)),
                  ),
                ],
              ]),
            ),
          ),
        ),
      ]),
    );
  }
}
