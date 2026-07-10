import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data.dart';
import '../state.dart';
import '../theme.dart';
import '../widgets.dart';

// ============================ UNIT SELECTION ============================

class UnitsScreen extends StatelessWidget {
  const UnitsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final p = projectById(app.detailId);
    final rows = unitRows((p.price * .72).round());
    final sel = app.selectedUnit;
    final bd = sel != null ? unitBreakdown(sel.price) : null;

    return Scaffold(
      body: Stack(children: [
        Column(children: [
          Container(
            padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 8, 20, 14),
            decoration: const BoxDecoration(
              color: Color(0xF2FBFBFD),
              border: Border(bottom: BorderSide(color: Color(0x0D0B1E50))),
            ),
            child: Row(children: [
              const BackBtn(),
              const SizedBox(width: 13),
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('Select your unit', style: serif(19)),
                Text('${p.name} · Tower A', style: sans(11.5, color: C.muted)),
              ]),
            ]),
          ),
          Expanded(
            child: ListView(padding: const EdgeInsets.only(bottom: 130), children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(22, 16, 22, 8),
                child: Row(children: [
                  for (final (label, box) in [
                    ('Available', BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(4), border: Border.all(color: C.emerald, width: 1.5))),
                    ('Reserved', BoxDecoration(color: C.amber, borderRadius: BorderRadius.circular(4))),
                    ('Booked', BoxDecoration(color: const Color(0xFFD6DAE4), borderRadius: BorderRadius.circular(4))),
                  ]) ...[
                    Container(width: 13, height: 13, decoration: box),
                    const SizedBox(width: 6),
                    Text(label, style: sans(11, w: 700, color: C.slate)),
                    const SizedBox(width: 16),
                  ],
                ]),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 0),
                child: CardBox(
                  radius: 18,
                  padding: const EdgeInsets.fromLTRB(12, 14, 12, 8),
                  child: Column(children: [
                    Row(children: [
                      SizedBox(width: 30, child: Text('FLR', style: sans(9, w: 800, color: C.muted, ls: .5))),
                      for (final c in ['A', 'B', 'C', 'D'])
                        Expanded(child: Center(child: Text(c, style: sans(10, w: 800, color: C.muted)))),
                    ]),
                    const SizedBox(height: 10),
                    for (final row in rows)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 7),
                        child: Row(children: [
                          SizedBox(width: 30, child: Center(child: Text('${row.first.floor}', style: sans(11, w: 800, color: C.mutedDark)))),
                          for (final u in row)
                            Expanded(
                              child: GestureDetector(
                                onTap: u.st == 'available' ? () => app.selectUnit(u) : null,
                                child: Container(
                                  height: 34,
                                  margin: const EdgeInsets.symmetric(horizontal: 3.5),
                                  decoration: BoxDecoration(
                                    color: sel?.num == u.num
                                        ? C.blue
                                        : u.st == 'available'
                                            ? Colors.white
                                            : u.st == 'reserved'
                                                ? C.amber
                                                : const Color(0xFFD6DAE4),
                                    borderRadius: BorderRadius.circular(9),
                                    border: u.st == 'available' && sel?.num != u.num
                                        ? Border.all(color: C.emerald, width: 1.5)
                                        : null,
                                  ),
                                  child: Center(
                                    child: Text('${u.num}',
                                        style: sans(10.5, w: 800,
                                            color: sel?.num == u.num
                                                ? Colors.white
                                                : u.st == 'available'
                                                    ? C.emeraldDark
                                                    : u.st == 'reserved'
                                                        ? Colors.white
                                                        : C.muted)),
                                  ),
                                ),
                              ),
                            ),
                        ]),
                      ),
                  ]),
                ),
              ),
              if (sel != null && bd != null)
                Container(
                  margin: const EdgeInsets.fromLTRB(20, 16, 20, 0),
                  padding: const EdgeInsets.all(18),
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(18),
                    gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0B0F17), Color(0xFF16213E)]),
                  ),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text('Unit selected', style: sans(11, color: const Color(0x99FFFFFF))),
                        Text('Unit ${sel.num} · Tower A', style: sans(19, w: 800, color: Colors.white)),
                      ]),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 5),
                        decoration: BoxDecoration(color: const Color(0x3300B67A), borderRadius: BorderRadius.circular(20)),
                        child: Text('Available', style: sans(10.5, w: 800, color: C.emeraldNeon)),
                      ),
                    ]),
                    const SizedBox(height: 13),
                    for (final (k, v) in bd.lines)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 8),
                        child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                          Text(k, style: sans(12, color: const Color(0x9EFFFFFF))),
                          Text('₹${fmtC(v)}', style: sans(12.5, w: 700, color: Colors.white)),
                        ]),
                      ),
                    const Divider(color: Color(0x1FFFFFFF), height: 20),
                    Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                      Text('All-inclusive', style: sans(13, w: 800, color: Colors.white)),
                      Text('₹${fmtC(bd.total)}', style: sans(19, w: 800, color: Colors.white)),
                    ]),
                  ]),
                ),
            ]),
          ),
        ]),
        Positioned(
          left: 0, right: 0, bottom: 0,
          child: Container(
            padding: const EdgeInsets.fromLTRB(18, 12, 18, 14),
            color: const Color(0xF5FBFBFD),
            child: GestureDetector(
              onTap: sel != null ? () => Navigator.of(context).pushNamed('/booking') : null,
              child: Container(
                height: 56,
                padding: const EdgeInsets.only(left: 20, right: 8),
                decoration: BoxDecoration(
                  color: sel != null ? C.blue : const Color(0xFFB9C2D8),
                  borderRadius: BorderRadius.circular(16),
                  boxShadow: sel != null
                      ? [BoxShadow(color: C.blue.withValues(alpha: .4), blurRadius: 16, offset: const Offset(0, 12))]
                      : null,
                ),
                child: Row(children: [
                  Expanded(
                    child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(
                        sel != null && bd != null ? 'Token ₹${fmtC(bd.token)} · refundable' : 'Pick an available unit above',
                        style: sans(11, w: 600, color: const Color(0xB3FFFFFF)),
                      ),
                      Text(sel != null ? 'Book Unit ${sel.num} now' : 'Select a unit', style: sans(15, w: 800, color: Colors.white)),
                    ]),
                  ),
                  Container(
                    width: 40, height: 40,
                    decoration: BoxDecoration(color: const Color(0x2EFFFFFF), borderRadius: BorderRadius.circular(12)),
                    child: const Icon(Icons.arrow_forward_rounded, size: 20, color: Colors.white),
                  ),
                ]),
              ),
            ),
          ),
        ),
      ]),
    );
  }
}

// ============================ BOOKING FLOW ============================

class BookingScreen extends StatefulWidget {
  const BookingScreen({super.key});
  @override
  State<BookingScreen> createState() => _BookingScreenState();
}

class _BookingScreenState extends State<BookingScreen> {
  int step = 0;
  static const names = ['Confirm unit', 'KYC', 'Documents', 'Token payment', 'Done'];

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final p = projectById(app.detailId);
    final unit = app.selectedUnit ?? const Unit(1203, 12, 'C', 'available', 18900000);
    final bd = unitBreakdown(unit.price);
    final token = '₹${fmtC(bd.token)}';
    final cta = ['Confirm & continue', 'Verify & continue', 'Continue to payment', 'Pay $token token', 'View my booking'][step];

    return Scaffold(
      body: Stack(children: [
        Column(children: [
          Container(
            padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 8, 20, 16),
            decoration: const BoxDecoration(
              color: Color(0xF2FBFBFD),
              border: Border(bottom: BorderSide(color: Color(0x0D0B1E50))),
            ),
            child: Column(children: [
              Row(children: [
                BackBtn(onTap: () => step > 0 && step < 4 ? setState(() => step--) : Navigator.of(context).maybePop()),
                const SizedBox(width: 13),
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('Book your flat', style: serif(19)),
                  Text('${p.name} · ${names[step]}', style: sans(11.5, color: C.muted)),
                ]),
              ]),
              const SizedBox(height: 16),
              StepDots(step, 5),
            ]),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(20, 22, 20, 120),
              children: [
                [_confirm(p, unit, bd), _kyc(), _docs(), _payment(p, token), _done(p, unit, token)][step],
              ],
            ),
          ),
        ]),
        Positioned(
          left: 0, right: 0, bottom: 0,
          child: Container(
            padding: const EdgeInsets.fromLTRB(18, 12, 18, 14),
            color: const Color(0xF5FBFBFD),
            child: PrimaryButton(
              cta,
              color: step == 4 ? C.emerald : C.blue,
              icon: step < 4 ? Icons.arrow_forward_rounded : null,
              onTap: () => step < 4 ? setState(() => step++) : Navigator.of(context).pushReplacementNamed('/shell'),
            ),
          ),
        ),
      ]),
    );
  }

  Widget _title(String t, String s) => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(t, style: serif(22)),
        const SizedBox(height: 4),
        Text(s, style: sans(13, color: C.muted)),
        const SizedBox(height: 18),
      ]);

  Widget _confirm(Project p, Unit unit, ({List<(String, int)> lines, int total, int token}) bd) =>
      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _title('Confirm your unit', 'Review before you reserve.'),
        CardBox(
          radius: 18,
          child: Row(children: [
            GradBox(p.grad, width: 70, height: 70, radius: BorderRadius.circular(14)),
            const SizedBox(width: 13),
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(p.name, style: sans(15, w: 800)),
              const SizedBox(height: 2),
              Text('Unit ${unit.num} · Floor ${unit.floor} · Tower A', style: sans(12, color: C.muted)),
              const SizedBox(height: 8),
              Text('₹${fmtC(bd.total)}', style: sans(15, w: 800, color: C.blue)),
            ]),
          ]),
        ),
        const SizedBox(height: 14),
        Container(
          padding: const EdgeInsets.all(13),
          decoration: BoxDecoration(color: const Color(0x1200B67A), borderRadius: BorderRadius.circular(14)),
          child: Row(children: [
            const Icon(Icons.verified_user_outlined, size: 20, color: C.emerald),
            const SizedBox(width: 9),
            Expanded(child: Text('Price locked for 72 hours after token payment', style: sans(12, w: 700, color: C.emeraldDark))),
          ]),
        ),
      ]);

  Widget _field(String label, String value, {Widget? trail, Color? border, Color? fill}) =>
      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(label, style: sans(11, w: 800, color: C.mutedDark)),
        const SizedBox(height: 7),
        Container(
          height: 52,
          padding: const EdgeInsets.symmetric(horizontal: 15),
          decoration: BoxDecoration(
            color: fill ?? Colors.white,
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: border ?? C.borderInput, width: 1.5),
          ),
          child: Row(children: [
            Expanded(child: Text(value, style: sans(14, w: 600, ls: 1))),
            if (trail != null) trail,
          ]),
        ),
        const SizedBox(height: 12),
      ]);

  Widget _kyc() => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _title('KYC verification', 'Required by RERA for direct bookings.'),
        _field('FULL NAME (as per PAN)', 'Rahul Sharma'),
        _field('PAN NUMBER', 'ABCPS••••K', trail: const Icon(Icons.check_circle_rounded, size: 20, color: C.emerald)),
        _field('AADHAAR (OTP verified)', 'XXXX XXXX 4821',
            trail: Text('Verified', style: sans(11, w: 800, color: C.emeraldDark)),
            border: C.emerald, fill: const Color(0x0D00B67A)),
      ]);

  Widget _docs() => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _title('Upload documents', 'Securely stored & shared only with the builder.'),
        for (final (t, s) in [('Address proof', 'Uploaded · aadhaar.pdf'), ('Income proof', 'Uploaded · salary-slip.pdf')])
          Padding(
            padding: const EdgeInsets.only(bottom: 11),
            child: CardBox(
              child: Row(children: [
                Container(
                  width: 38, height: 38,
                  decoration: BoxDecoration(color: const Color(0x1A00B67A), borderRadius: BorderRadius.circular(11)),
                  child: const Icon(Icons.check_circle_rounded, size: 18, color: C.emerald),
                ),
                const SizedBox(width: 12),
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(t, style: sans(13, w: 800)),
                  Text(s, style: sans(11, w: 600, color: C.emeraldDark)),
                ]),
              ]),
            ),
          ),
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(15),
            border: Border.all(color: const Color(0xFFC9D0E0), width: 1.5),
          ),
          child: Row(children: [
            Container(
              width: 38, height: 38,
              decoration: BoxDecoration(color: C.chipBg, borderRadius: BorderRadius.circular(11)),
              child: const Icon(Icons.add_rounded, size: 18, color: C.muted),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('Bank statement', style: sans(13, w: 800)),
                Text('Optional · for loan', style: sans(11, color: C.muted)),
              ]),
            ),
            Text('Add', style: sans(12, w: 800, color: C.blue)),
          ]),
        ),
      ]);

  Widget _payment(Project p, String token) => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _title('Token payment', "Paid directly to ${p.builder}'s RERA escrow."),
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(18),
            gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0B0F17), Color(0xFF16213E)]),
          ),
          child: Column(children: [
            Text('Token amount', style: sans(12, color: const Color(0x99FFFFFF))),
            const SizedBox(height: 4),
            Text(token, style: sans(34, w: 800, color: Colors.white)),
            const SizedBox(height: 4),
            Text('5% of unit value · refundable per RERA', style: sans(11, color: const Color(0x80FFFFFF))),
          ]),
        ),
        const SizedBox(height: 14),
        for (final (label, sel) in [('UPI / Netbanking', true), ('Credit / Debit card', false)])
          Padding(
            padding: const EdgeInsets.only(bottom: 9),
            child: Container(
              padding: const EdgeInsets.all(13),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: sel ? C.blue : C.border, width: sel ? 1.5 : 1),
              ),
              child: Row(children: [
                Container(
                  width: 34, height: 34,
                  decoration: BoxDecoration(color: sel ? const Color(0x1A0A4DFF) : C.chipBg, borderRadius: BorderRadius.circular(10)),
                  child: Center(child: Text('₹', style: sans(13, w: 800, color: sel ? C.blue : C.muted))),
                ),
                const SizedBox(width: 12),
                Expanded(child: Text(label, style: sans(13, w: 800))),
                Container(
                  width: 20, height: 20,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(color: sel ? C.blue : const Color(0xFFD6DAE4), width: sel ? 5 : 1.5),
                  ),
                ),
              ]),
            ),
          ),
      ]);

  Widget _done(Project p, Unit unit, String token) => Column(children: [
        const SizedBox(height: 24),
        Container(
          width: 96, height: 96,
          decoration: const BoxDecoration(
            shape: BoxShape.circle,
            gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF00D68A), Color(0xFF00A86B)]),
          ),
          child: const Icon(Icons.check_rounded, size: 48, color: Colors.white),
        ),
        const SizedBox(height: 22),
        Text('Flat reserved!', style: serif(26)),
        const SizedBox(height: 8),
        Text(
          'Unit ${unit.num} at ${p.name} is reserved in your name. Booking ID #LN-48217',
          textAlign: TextAlign.center,
          style: sans(14, color: C.mutedDark, height: 1.5),
        ),
        const SizedBox(height: 22),
        CardBox(
          radius: 18,
          padding: const EdgeInsets.all(16),
          child: Column(children: [
            for (final (k, v, blue) in [('Token paid', token, false), ('Builder', p.builder, false), ('Next step', 'Agreement signing', true)])
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  Text(k, style: sans(12, color: C.muted)),
                  Text(v, style: sans(13, w: 800, color: blue ? C.blue : C.ink)),
                ]),
              ),
          ]),
        ),
      ]);
}
