import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import '../data.dart';
import '../state.dart';
import '../theme.dart';
import '../widgets.dart';

class UploadScreen extends StatefulWidget {
  const UploadScreen({super.key});
  @override
  State<UploadScreen> createState() => _UploadScreenState();
}

class _UploadScreenState extends State<UploadScreen> {
  static const builder = 'Auric Developers';
  static const stepNames = ['Project details', 'RERA verification', 'Inventory & pricing', 'Review & submit'];

  int step = 0;
  final name = TextEditingController();
  final area = TextEditingController();
  final rera = TextEditingController();
  final price = TextEditingController(text: '19000000');
  final units = TextEditingController(text: '120');
  String city = 'Mumbai';
  final bhks = <String>{'2 BHK', '3 BHK'};
  bool checking = false;
  ReraVerdict? verdict;
  bool submitted = false;

  String get bhkLabel => '${(bhks.toList()..sort()).map((b) => b.replaceAll(' BHK', '')).join(',')} BHK';
  int get priceNum => int.tryParse(price.text) ?? 0;

  bool get canNext => switch (step) {
        0 => name.text.trim().length >= 3 && area.text.trim().length >= 2 && bhks.isNotEmpty,
        1 => verdict?.status == 'verified' || verdict?.status == 'manual_review',
        2 => priceNum >= 1000000 && (int.tryParse(units.text) ?? 0) > 0,
        _ => true,
      };

  Future<void> _check() async {
    setState(() {
      checking = true;
      verdict = null;
    });
    final v = await verifyRera(rera.text, builder);
    if (mounted) {
      setState(() {
        verdict = v;
        checking = false;
      });
    }
  }

  void _submit() {
    context.read<AppState>().addUpload(UploadedProject(
          name: name.text.trim(), area: area.text.trim(), city: city, bhk: bhkLabel,
          price: priceNum, units: int.parse(units.text),
          rera: rera.text.trim().toUpperCase(),
          reraStatus: verdict?.status == 'verified' ? 'verified' : 'manual_review',
        ));
    setState(() => submitted = true);
  }

  @override
  Widget build(BuildContext context) {
    final reraState = detectState(rera.text);
    final plausible = isPlausibleRera(rera.text);

    return Scaffold(
      backgroundColor: C.bgDark,
      body: Stack(children: [
        Column(children: [
          Container(
            padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 10, 20, 16),
            decoration: const BoxDecoration(
              gradient: LinearGradient(begin: Alignment(0.6, -1), end: Alignment(-0.4, 1), colors: [Color(0xFF16213E), C.bgDark]),
            ),
            child: Column(children: [
              Row(children: [
                BackBtn(dark: true, onTap: () => step > 0 && !submitted ? setState(() => step--) : Navigator.of(context).maybePop()),
                const SizedBox(width: 13),
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('Upload project', style: serif(20, color: Colors.white)),
                  Text('${submitted ? 'Submitted' : stepNames[step]} · $builder', style: sans(11.5, color: const Color(0x80FFFFFF))),
                ]),
              ]),
              if (!submitted) ...[const SizedBox(height: 16), StepDots(step, 4, dark: true)],
            ]),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(20, 20, 20, 120),
              children: [
                if (submitted)
                  _success()
                else
                  [_details(), _rera(reraState, plausible), _pricing(), _review()][step],
              ],
            ),
          ),
        ]),
        Positioned(
          left: 0, right: 0, bottom: 0,
          child: Container(
            padding: const EdgeInsets.fromLTRB(18, 12, 18, 14),
            color: const Color(0xF50A0D16),
            child: GestureDetector(
              onTap: canNext
                  ? () => submitted
                      ? Navigator.of(context).maybePop()
                      : step < 3
                          ? setState(() => step++)
                          : _submit()
                  : null,
              child: Container(
                height: 56,
                decoration: BoxDecoration(
                  color: !canNext ? const Color(0x14FFFFFF) : (submitted || step == 3 ? C.emerald : C.blue),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Center(
                  child: Row(mainAxisSize: MainAxisSize.min, children: [
                    Text(
                      submitted ? 'Back to dashboard' : step == 3 ? 'Submit for listing' : 'Continue',
                      style: sans(15, w: 800, color: canNext ? Colors.white : const Color(0x59FFFFFF)),
                    ),
                    if (!submitted && canNext) ...[
                      const SizedBox(width: 8),
                      const Icon(Icons.arrow_forward_rounded, size: 18, color: Colors.white),
                    ],
                  ]),
                ),
              ),
            ),
          ),
        ),
      ]),
    );
  }

  Widget _label(String t) => Padding(
        padding: const EdgeInsets.only(bottom: 8),
        child: Text(t, style: sans(11, w: 800, color: const Color(0x8CFFFFFF), ls: .4)),
      );

  Widget _field(TextEditingController c, String hint, {TextInputType? kb, List<TextInputFormatter>? fmts, ValueChanged<String>? onChanged}) =>
      Container(
        height: 52,
        padding: const EdgeInsets.symmetric(horizontal: 15),
        decoration: BoxDecoration(
          color: C.w06,
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: const Color(0x17FFFFFF)),
        ),
        child: Center(
          child: TextField(
            controller: c,
            keyboardType: kb,
            inputFormatters: fmts,
            onChanged: onChanged ?? (_) => setState(() {}),
            style: sans(14.5, w: 600, color: Colors.white),
            decoration: InputDecoration(
              border: InputBorder.none,
              isDense: true,
              hintText: hint,
              hintStyle: sans(14.5, w: 600, color: const Color(0x4DFFFFFF)),
            ),
          ),
        ),
      );

  Widget _details() => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _label('PROJECT NAME'),
        _field(name, 'e.g. Auric Bayside'),
        const SizedBox(height: 14),
        _label('AREA / LOCALITY'),
        _field(area, 'e.g. Versova'),
        const SizedBox(height: 14),
        _label('CITY'),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final c in cityOptions) Chip2(c, c == city, () => setState(() => city = c), dark: true),
        ]),
        const SizedBox(height: 16),
        _label('CONFIGURATIONS'),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final b in ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK'])
            Chip2(b, bhks.contains(b), () => setState(() => bhks.contains(b) ? bhks.remove(b) : bhks.add(b)), dark: true),
        ]),
      ]);

  Widget _rera(String? reraState, bool plausible) => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Container(
          padding: const EdgeInsets.all(14),
          margin: const EdgeInsets.only(bottom: 18),
          decoration: BoxDecoration(
            color: const Color(0x1400B67A),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: const Color(0x3300B67A)),
          ),
          child: Row(children: [
            const Icon(Icons.verified_user_outlined, size: 20, color: Color(0xFF00D492)),
            const SizedBox(width: 10),
            Expanded(
              child: Text('Every listing is checked against the official state RERA registry before it can go live.',
                  style: sans(12, w: 600, color: const Color(0xCCFFFFFF), height: 1.4)),
            ),
          ]),
        ),
        _label('RERA REGISTRATION NUMBER'),
        _field(rera, 'e.g. P51800012345', onChanged: (_) => setState(() => verdict = null)),
        if (rera.text.trim().length > 3)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text(
              reraState != null
                  ? 'Format recognised · $reraState RERA'
                  : plausible
                      ? 'State not auto-detected — you can still verify; unmatched numbers go to manual review'
                      : 'Keep typing — RERA numbers are at least 8 characters',
              style: sans(11.5, w: 700, color: reraState != null ? C.blueLink : const Color(0xFFFFB86B)),
            ),
          ),
        const SizedBox(height: 12),
        GestureDetector(
          onTap: plausible && !checking ? _check : null,
          child: Container(
            height: 50,
            decoration: BoxDecoration(
              color: plausible && !checking ? C.blue : const Color(0x14FFFFFF),
              borderRadius: BorderRadius.circular(14),
            ),
            child: Center(
              child: Row(mainAxisSize: MainAxisSize.min, children: [
                if (checking) ...[
                  const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white)),
                  const SizedBox(width: 10),
                ],
                Text(checking ? 'Checking registry…' : 'Verify against RERA registry',
                    style: sans(14, w: 800, color: plausible && !checking ? Colors.white : const Color(0x66FFFFFF))),
              ]),
            ),
          ),
        ),
        if (verdict != null) _verdictCard(verdict!),
      ]);

  Widget _verdictCard(ReraVerdict v) {
    final (bg, border, title, icon, iconColor) = switch (v.status) {
      'verified' => (const Color(0x1A00B67A), const Color(0x4D00B67A), 'Registration verified', Icons.check_circle_rounded, C.emerald),
      'manual_review' => (const Color(0x17FFB020), const Color(0x40FFB020), 'Needs manual verification', Icons.warning_amber_rounded, const Color(0xFFFFB86B)),
      'mismatch' => (const Color(0x1AFF4D6D), const Color(0x40FF4D6D), 'Verification failed', Icons.warning_amber_rounded, C.redSoft),
      _ => (const Color(0x1AFF4D6D), const Color(0x40FF4D6D), 'Invalid number', Icons.warning_amber_rounded, C.redSoft),
    };
    return Container(
      margin: const EdgeInsets.only(top: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(16), border: Border.all(color: border)),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [
          Icon(icon, size: 20, color: iconColor),
          const SizedBox(width: 9),
          Text(title, style: sans(14, w: 800, color: Colors.white)),
        ]),
        if (v.record != null) ...[
          const SizedBox(height: 10),
          for (final (k, val) in [
            ('Registered project', v.record!.projectName),
            ('Promoter', v.record!.promoter),
            ('District', v.record!.district),
            ('Valid till', v.record!.validTill),
          ])
            Padding(
              padding: const EdgeInsets.only(bottom: 6),
              child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text(k, style: sans(11.5, color: const Color(0x8CFFFFFF))),
                Text(val, style: sans(12, w: 700, color: Colors.white)),
              ]),
            ),
        ],
        if (v.reason != null && v.status != 'verified')
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text(v.reason!, style: sans(11.5, color: const Color(0xA6FFFFFF), height: 1.4)),
          ),
        if (v.status == 'manual_review')
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text('You can still submit — the listing stays hidden until an admin verifies it.',
                style: sans(11.5, w: 700, color: const Color(0xFFFFB86B))),
          ),
      ]),
    );
  }

  Widget _pricing() => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _label('STARTING PRICE (₹)'),
        _field(price, 'e.g. 19000000', kb: TextInputType.number, fmts: [FilteringTextInputFormatter.digitsOnly]),
        if (priceNum > 0)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text('Will display as ${fmt(priceNum)} onward', style: sans(11.5, w: 700, color: C.blueLink)),
          ),
        const SizedBox(height: 14),
        _label('TOTAL UNITS'),
        _field(units, 'e.g. 120', kb: TextInputType.number, fmts: [FilteringTextInputFormatter.digitsOnly]),
        const SizedBox(height: 16),
        _label('MEDIA'),
        Row(children: [
          for (final m in ['Cover photo', 'Floor plans', 'Brochure PDF']) ...[
            Expanded(
              child: Container(
                height: 82,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: const Color(0x38FFFFFF), width: 1.5),
                ),
                child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                  Text('+', style: sans(20, w: 800, color: const Color(0x66FFFFFF))),
                  const SizedBox(height: 4),
                  Text(m, style: sans(10, w: 700, color: const Color(0x80FFFFFF))),
                ]),
              ),
            ),
            if (m != 'Brochure PDF') const SizedBox(width: 10),
          ],
        ]),
      ]);

  Widget _review() => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        GlassBox(
          padding: const EdgeInsets.all(16),
          radius: 18,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(name.text, style: sans(17, w: 800, color: Colors.white)),
            const SizedBox(height: 3),
            Text('${area.text}, $city', style: sans(12, color: const Color(0x8CFFFFFF))),
            const Divider(color: Color(0x1AFFFFFF), height: 26),
            for (final (k, v, c) in [
              ('RERA', '${rera.text.toUpperCase()} · ${verdict?.status == 'verified' ? 'Verified ✓' : 'Manual review'}',
                  verdict?.status == 'verified' ? const Color(0xFF00D492) : const Color(0xFFFFB86B)),
              ('Configurations', bhkLabel, Colors.white),
              ('Starting price', '${fmt(priceNum)} onward', Colors.white),
              ('Inventory', '${units.text} units', Colors.white),
            ])
              Padding(
                padding: const EdgeInsets.only(bottom: 9),
                child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  Text(k, style: sans(12, color: const Color(0x8CFFFFFF))),
                  Text(v, style: sans(12.5, w: 800, color: c)),
                ]),
              ),
          ]),
        ),
        const SizedBox(height: 14),
        Text(
          'By submitting you confirm the details match the RERA registration and authorise LaunchNest to display registry data alongside your listing.',
          style: sans(11.5, color: const Color(0x73FFFFFF), height: 1.45),
        ),
      ]);

  Widget _success() => Column(children: [
        const SizedBox(height: 26),
        Container(
          width: 88, height: 88,
          decoration: const BoxDecoration(
            shape: BoxShape.circle,
            gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF00D68A), Color(0xFF00A86B)]),
          ),
          child: const Icon(Icons.check_rounded, size: 44, color: Colors.white),
        ),
        const SizedBox(height: 20),
        Text('Project submitted', style: serif(24, color: Colors.white)),
        const SizedBox(height: 8),
        Text(
          '${name.text} is ${verdict?.status == 'verified' ? 'RERA-verified and queued for listing review. It typically goes live within 24 hours.' : 'queued for manual RERA verification by the LaunchNest admin team.'}',
          textAlign: TextAlign.center,
          style: sans(13.5, color: const Color(0x99FFFFFF), height: 1.5),
        ),
        const SizedBox(height: 22),
        GlassBox(
          padding: const EdgeInsets.all(16),
          child: Column(children: [
            for (final (k, v, c) in [
              ('RERA status', verdict?.status == 'verified' ? 'Verified ✓' : 'Manual review',
                  verdict?.status == 'verified' ? const Color(0xFF00D492) : const Color(0xFFFFB86B)),
              ('Inventory', '${units.text} units · $bhkLabel', Colors.white),
              ('Starting price', fmt(priceNum), Colors.white),
            ])
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  Text(k, style: sans(12, color: const Color(0x8CFFFFFF))),
                  Text(v, style: sans(13, w: 800, color: c)),
                ]),
              ),
          ]),
        ),
      ]);
}
