import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../theme.dart';
import '../widgets.dart';

class LoanScreen extends StatefulWidget {
  const LoanScreen({super.key});
  @override
  State<LoanScreen> createState() => _LoanScreenState();
}

class _LoanScreenState extends State<LoanScreen> {
  double income = 120000;
  int tenure = 20;
  static const banks = [('HDFC Home Loans', 8.4, Color(0xFF004C8F)), ('State Bank of India', 8.5, Color(0xFF22409A)), ('ICICI Bank', 8.65, Color(0xFFAE282E)), ('Axis Bank', 8.75, Color(0xFF97144D))];

  @override
  Widget build(BuildContext context) {
    final maxEmi = (income * .55).round();
    final eligible = loanFromEmi(maxEmi, 8.5, tenure);
    final pct = ((eligible / 15000000) * 100).clamp(8, 100).round();
    final color = pct > 66 ? C.emeraldNeon : pct > 33 ? const Color(0xFFFFD166) : C.redSoft;
    final label = pct > 66 ? 'Excellent' : pct > 33 ? 'Good' : 'Fair';

    return Scaffold(
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        Padding(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 8, 22, 14),
          child: Row(children: [
            const BackBtn(),
            const SizedBox(width: 13),
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Loan eligibility', style: serif(21)),
              Text('Estimate in seconds · no credit hit', style: sans(11.5, color: C.muted)),
            ]),
          ]),
        ),
        Container(
          margin: const EdgeInsets.symmetric(horizontal: 20),
          padding: const EdgeInsets.symmetric(vertical: 22, horizontal: 18),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(22),
            gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0B0F17), Color(0xFF16213E)]),
          ),
          child: Column(children: [
            CustomPaint(size: const Size(180, 98), painter: _GaugePainter(pct / 100, color)),
            Text(label, style: sans(13, w: 800, color: color)),
            const SizedBox(height: 12),
            Text("You're eligible for up to", style: sans(11, color: const Color(0x99FFFFFF))),
            Text(fmt(eligible), style: sans(32, w: 800, color: Colors.white, ls: -.5)),
            const SizedBox(height: 3),
            Text('at 8.5% over $tenure years · EMI ₹${fmtC(maxEmi)}/mo', style: sans(11, color: const Color(0x80FFFFFF))),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 20, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Text('Monthly income', style: sans(13, w: 800)),
              Text('₹${fmtC(income)}', style: sans(16, w: 800, color: C.blue)),
            ]),
            SliderTheme(
              data: SliderThemeData(
                activeTrackColor: C.blue,
                inactiveTrackColor: C.borderInput,
                thumbColor: Colors.white,
                overlayShape: SliderComponentShape.noOverlay,
                trackHeight: 6,
              ),
              child: Slider(
                value: income,
                min: 40000,
                max: 500000,
                divisions: 92,
                onChanged: (v) => setState(() => income = (v / 5000).round() * 5000),
              ),
            ),
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Text('₹40K', style: sans(10.5, color: C.muted)),
              Text('₹5L', style: sans(10.5, color: C.muted)),
            ]),
            const SizedBox(height: 20),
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
            Text('Pre-approved bank offers', style: sans(13, w: 800)),
            const SizedBox(height: 12),
            for (final (bank, rate, logo) in banks)
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: CardBox(
                  child: Row(children: [
                    Container(
                      width: 42, height: 42,
                      decoration: BoxDecoration(color: logo, borderRadius: BorderRadius.circular(12)),
                      child: const Icon(Icons.account_balance_rounded, size: 20, color: Colors.white),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(bank, style: sans(13.5, w: 800)),
                        const SizedBox(height: 1),
                        Text('EMI ₹${fmtC(emiCalc(eligible, rate, tenure))}/mo', style: sans(11, color: C.muted)),
                      ]),
                    ),
                    Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
                      Text('$rate%', style: sans(15, w: 800, color: C.emeraldDark)),
                      Text('interest p.a.', style: sans(9.5, color: C.muted)),
                    ]),
                  ]),
                ),
              ),
            const SizedBox(height: 8),
            Center(child: Text('Indicative only · final approval subject to bank verification', style: sans(10.5, color: C.faint))),
          ]),
        ),
      ]),
    );
  }
}

class _GaugePainter extends CustomPainter {
  final double frac;
  final Color color;
  _GaugePainter(this.frac, this.color);

  @override
  void paint(Canvas canvas, Size size) {
    const sw = 14.0;
    final center = Offset(size.width / 2, size.height - 8);
    final r = size.width / 2 - sw;
    final track = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = sw
      ..strokeCap = StrokeCap.round
      ..color = const Color(0x1FFFFFFF);
    canvas.drawArc(Rect.fromCircle(center: center, radius: r), math.pi, math.pi, false, track);
    if (frac > .02) {
      canvas.drawArc(Rect.fromCircle(center: center, radius: r), math.pi, math.pi * frac, false, track..color = color);
    }
  }

  @override
  bool shouldRepaint(covariant _GaugePainter old) => old.frac != frac || old.color != color;
}
