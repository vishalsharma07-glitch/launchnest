import 'package:flutter/material.dart';
import '../theme.dart';
import '../widgets.dart';

// ============================ DOCUMENTS VAULT ============================

class VaultScreen extends StatelessWidget {
  const VaultScreen({super.key});

  static const groups = <(String, List<(IconData, String, String, String)>)>[
    // section → (icon, title, sub, state: ok|action|missing)
    ('Identity & KYC', [
      (Icons.badge_outlined, 'PAN card', 'Verified · ABCPS••••K', 'ok'),
      (Icons.fingerprint_rounded, 'Aadhaar (masked)', 'OTP verified · XXXX 4821', 'ok'),
    ]),
    ('Booking · Meridian Skyline 1203', [
      (Icons.receipt_long_outlined, 'Token receipt', '#LN-48217 · ₹9,45,000', 'ok'),
      (Icons.description_outlined, 'Cost sheet', 'All-inclusive breakup · PDF', 'ok'),
      (Icons.history_edu_outlined, 'Agreement for sale', 'Draft shared — review & e-sign', 'action'),
      (Icons.account_balance_outlined, 'Loan sanction letter', 'HDFC · ₹1.2 Cr', 'ok'),
    ]),
    ('Project legal pack', [
      (Icons.verified_user_outlined, 'RERA certificate', 'P51800012345 · valid till Dec 2027', 'ok'),
      (Icons.gavel_outlined, 'Title report', 'Clear title · 30-year search', 'ok'),
      (Icons.foundation_outlined, 'Commencement certificate', 'Not yet uploaded by builder', 'missing'),
    ]),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        Padding(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 8, 22, 6),
          child: Row(children: [
            const BackBtn(),
            const SizedBox(width: 13),
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Documents vault', style: serif(21)),
              Text('Everything for your purchase, in one place', style: sans(11.5, color: C.muted)),
            ]),
          ]),
        ),
        // action needed banner
        Container(
          margin: const EdgeInsets.fromLTRB(20, 10, 20, 0),
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
          decoration: BoxDecoration(
            color: const Color(0x1FE08A2B),
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: const Color(0x40E08A2B)),
          ),
          child: Row(children: [
            const Icon(Icons.edit_document, size: 18, color: C.amber),
            const SizedBox(width: 10),
            Expanded(child: Text('1 document needs your signature — Agreement for sale', style: sans(12, w: 700, color: const Color(0xFF9A5E17)))),
            Text('Sign', style: sans(12, w: 800, color: C.amber)),
          ]),
        ),
        for (final (section, docs) in groups) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(22, 20, 22, 11),
            child: Text(section.toUpperCase(), style: sans(11, w: 800, color: C.muted, ls: .4)),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Column(children: [
              for (final (ic, title, sub, state) in docs)
                Padding(
                  padding: const EdgeInsets.only(bottom: 9),
                  child: CardBox(
                    child: Row(children: [
                      Container(
                        width: 40, height: 40,
                        decoration: BoxDecoration(
                          color: state == 'ok' ? const Color(0x1A00B67A) : state == 'action' ? const Color(0x1FE08A2B) : C.chipBg,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Icon(ic, size: 19, color: state == 'ok' ? C.emerald : state == 'action' ? C.amber : C.muted),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(title, style: sans(13.5, w: 800)),
                          const SizedBox(height: 1),
                          Text(sub, style: sans(11, color: state == 'missing' ? C.amber : C.muted)),
                        ]),
                      ),
                      if (state == 'ok')
                        const Icon(Icons.download_rounded, size: 18, color: C.blue)
                      else if (state == 'action')
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
                          decoration: BoxDecoration(color: C.amber, borderRadius: BorderRadius.circular(9)),
                          child: Text('e-Sign', style: sans(11, w: 800, color: Colors.white)),
                        )
                      else
                        const Icon(Icons.hourglass_empty_rounded, size: 17, color: C.faint),
                    ]),
                  ),
                ),
            ]),
          ),
        ],
        const SizedBox(height: 10),
        Center(
          child: Row(mainAxisSize: MainAxisSize.min, children: [
            const Icon(Icons.lock_outline_rounded, size: 13, color: C.muted),
            const SizedBox(width: 6),
            Text('256-bit encrypted · shared only with your builder & bank', style: sans(11, color: C.muted)),
          ]),
        ),
      ]),
    );
  }
}

// ============================ CHAT WITH REP ============================

class ChatScreen extends StatefulWidget {
  const ChatScreen({super.key});
  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final input = TextEditingController();
  final messages = <(bool, String)>[
    // fromMe, text
    (false, 'Hi Rahul! Priya here from Auric. Saw you shortlisted Unit 1203 — happy to help 😊'),
    (true, 'Hi Priya! Is the 12th-floor sea view unit still available?'),
    (false, 'Yes! 1203 is available. Token is ₹9.45L and price-locks it for 72 hours.'),
    (true, 'What about the PLC charges? Can they be waived?'),
    (false, 'For launch week bookings we can waive 50% of PLC — I\'ll send the revised cost sheet here.'),
  ];

  void _send() {
    final t = input.text.trim();
    if (t.isEmpty) return;
    setState(() {
      messages.add((true, t));
      input.clear();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(children: [
        Container(
          padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 8, 20, 12),
          decoration: const BoxDecoration(
            color: Color(0xF2FBFBFD),
            border: Border(bottom: BorderSide(color: Color(0x0D0B1E50))),
          ),
          child: Row(children: [
            const BackBtn(),
            const SizedBox(width: 13),
            Container(
              width: 42, height: 42,
              decoration: const BoxDecoration(
                shape: BoxShape.circle,
                gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0A2540), Color(0xFF3B6FD4)]),
              ),
              child: Center(child: Text('PK', style: sans(14, w: 800, color: Colors.white))),
            ),
            const SizedBox(width: 11),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [
                  Text('Priya Kulkarni', style: sans(14.5, w: 800)),
                  const SizedBox(width: 5),
                  const Icon(Icons.verified_rounded, size: 14, color: C.blue),
                ]),
                Row(children: [
                  Container(width: 7, height: 7, decoration: const BoxDecoration(shape: BoxShape.circle, color: C.emerald)),
                  const SizedBox(width: 5),
                  Text('Online · replies in ~5 min', style: sans(10.5, color: C.muted)),
                ]),
              ]),
            ),
            const Icon(Icons.call_outlined, size: 20, color: C.blue),
          ]),
        ),
        // context strip
        Container(
          margin: const EdgeInsets.fromLTRB(20, 12, 20, 0),
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
          decoration: BoxDecoration(color: C.chipBg, borderRadius: BorderRadius.circular(13)),
          child: Row(children: [
            const GradBox([0xFF0A2540, 0xFF143A6B, 0xFF3B6FD4], width: 34, height: 34, radius: BorderRadius.all(Radius.circular(9))),
            const SizedBox(width: 10),
            Expanded(child: Text('Meridian Skyline · Unit 1203 · ₹2.19 Cr all-in', style: sans(11.5, w: 700, color: C.slate))),
            Text('View', style: sans(11.5, w: 800, color: C.blue)),
          ]),
        ),
        Expanded(
          child: ListView(padding: const EdgeInsets.fromLTRB(20, 16, 20, 12), children: [
            for (final (mine, text) in messages)
              Align(
                alignment: mine ? Alignment.centerRight : Alignment.centerLeft,
                child: Container(
                  margin: const EdgeInsets.only(bottom: 10),
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
                  constraints: BoxConstraints(maxWidth: MediaQuery.of(context).size.width * .74),
                  decoration: BoxDecoration(
                    color: mine ? C.blue : Colors.white,
                    borderRadius: BorderRadius.only(
                      topLeft: const Radius.circular(16),
                      topRight: const Radius.circular(16),
                      bottomLeft: Radius.circular(mine ? 16 : 5),
                      bottomRight: Radius.circular(mine ? 5 : 16),
                    ),
                    border: mine ? null : Border.all(color: C.border),
                  ),
                  child: Text(text, style: sans(13, w: mine ? 600 : 500, color: mine ? Colors.white : C.inkSoft, height: 1.4)),
                ),
              ),
          ]),
        ),
        // quick replies + input
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.fromLTRB(20, 0, 20, 10),
          child: Row(children: [
            for (final q in ['Share cost sheet', 'Book a visit', 'Loan options'])
              Container(
                margin: const EdgeInsets.only(right: 8),
                padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 8),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: const Color(0x330A4DFF)),
                ),
                child: Text(q, style: sans(11.5, w: 700, color: C.blue)),
              ),
          ]),
        ),
        Container(
          padding: EdgeInsets.fromLTRB(14, 10, 14, MediaQuery.of(context).padding.bottom + 12),
          decoration: const BoxDecoration(color: Colors.white, border: Border(top: BorderSide(color: C.border))),
          child: Row(children: [
            Expanded(
              child: Container(
                height: 46,
                padding: const EdgeInsets.symmetric(horizontal: 15),
                decoration: BoxDecoration(color: C.chipBg, borderRadius: BorderRadius.circular(23)),
                child: Center(
                  child: TextField(
                    controller: input,
                    onSubmitted: (_) => _send(),
                    style: sans(13.5, w: 600),
                    decoration: InputDecoration(
                      border: InputBorder.none, isDense: true,
                      hintText: 'Message Priya…',
                      hintStyle: sans(13.5, color: C.muted),
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(width: 10),
            GestureDetector(
              onTap: _send,
              child: Container(
                width: 46, height: 46,
                decoration: const BoxDecoration(shape: BoxShape.circle, color: C.blue),
                child: const Icon(Icons.send_rounded, size: 20, color: Colors.white),
              ),
            ),
          ]),
        ),
      ]),
    );
  }
}

// ============================ REFER & EARN ============================

class ReferralScreen extends StatelessWidget {
  const ReferralScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: ListView(padding: const EdgeInsets.only(bottom: 40), children: [
        Container(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 8, 22, 26),
          decoration: const BoxDecoration(
            gradient: LinearGradient(
                begin: Alignment.topCenter, end: Alignment.bottomCenter,
                colors: [Color(0xFF3F2A5E), Color(0xFF2A1C44)]),
            borderRadius: BorderRadius.vertical(bottom: Radius.circular(30)),
          ),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            const BackBtn(dark: true),
            const SizedBox(height: 18),
            Text('Refer a friend,\nearn ₹50,000', style: serif(30, color: Colors.white, height: 1.12)),
            const SizedBox(height: 8),
            Text('When someone you refer books any RERA-verified home on LaunchNest.',
                style: sans(13, color: const Color(0xB3FFFFFF), height: 1.45)),
            const SizedBox(height: 18),
            Container(
              padding: const EdgeInsets.all(4),
              decoration: BoxDecoration(
                color: const Color(0x1FFFFFFF),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: const Color(0x2EFFFFFF)),
              ),
              child: Row(children: [
                Expanded(
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 14),
                    child: Text('RAHUL50K', style: sans(16, w: 800, color: Colors.white, ls: 2)),
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(13)),
                  child: Text('Copy & share', style: sans(12.5, w: 800, color: const Color(0xFF3F2A5E))),
                ),
              ]),
            ),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 20, 20, 0),
          child: Row(children: [
            for (final (n, label) in [('4', 'Friends invited'), ('2', 'Visited a site'), ('₹50K', 'Earned so far')]) ...[
              Expanded(
                child: CardBox(
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  child: Column(children: [
                    Text(n, style: sans(19, w: 800, color: C.purple)),
                    const SizedBox(height: 2),
                    Text(label, style: sans(10, w: 600, color: C.muted), textAlign: TextAlign.center),
                  ]),
                ),
              ),
              if (label != 'Earned so far') const SizedBox(width: 10),
            ],
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 22, 22, 12),
          child: Text('How it works', style: sans(13, w: 800)),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Column(children: [
            for (final (i, t, s) in [
              (1, 'Share your code', 'Friend signs up with RAHUL50K'),
              (2, 'They book a home', 'Any RERA-verified project, token paid'),
              (3, 'You both earn', '₹50,000 to you · ₹25,000 off their token'),
            ])
              Padding(
                padding: const EdgeInsets.only(bottom: 9),
                child: CardBox(
                  child: Row(children: [
                    Container(
                      width: 40, height: 40,
                      decoration: BoxDecoration(color: const Color(0x1A6C47B6), borderRadius: BorderRadius.circular(12)),
                      child: Center(child: Text('$i', style: sans(16, w: 800, color: C.purple))),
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
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 12, 22, 12),
          child: Text('Your referrals', style: sans(13, w: 800)),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Column(children: [
            for (final (init, name, status, color) in [
              ('AM', 'Arjun Mehta', 'Booked at Vantage One · ₹50,000 credited', C.emerald),
              ('NK', 'Neha Kapoor', 'Site visit scheduled Sat', C.blue),
              ('SD', 'Sanjay Divekar', 'Signed up · browsing', C.muted),
            ])
              Padding(
                padding: const EdgeInsets.only(bottom: 9),
                child: CardBox(
                  child: Row(children: [
                    Container(
                      width: 38, height: 38,
                      decoration: BoxDecoration(color: color.withValues(alpha: .12), borderRadius: BorderRadius.circular(11)),
                      child: Center(child: Text(init, style: sans(12, w: 800, color: color))),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(name, style: sans(13.5, w: 800)),
                        const SizedBox(height: 1),
                        Text(status, style: sans(11, color: C.muted)),
                      ]),
                    ),
                  ]),
                ),
              ),
          ]),
        ),
      ]),
    );
  }
}
