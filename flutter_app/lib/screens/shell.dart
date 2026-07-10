import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data.dart';
import '../state.dart';
import '../theme.dart';
import '../widgets.dart';

const _headerGrad = LinearGradient(
  begin: Alignment.topCenter,
  end: Alignment.bottomCenter,
  colors: [C.blueDark, C.blueDeep, C.blue],
  stops: [0, .6, 1],
);

class ShellScreen extends StatefulWidget {
  const ShellScreen({super.key});
  @override
  State<ShellScreen> createState() => _ShellScreenState();
}

class _ShellScreenState extends State<ShellScreen> {
  int tab = 0;

  static const _tabs = [
    (Icons.home_outlined, 'Home'),
    (Icons.search_rounded, 'Explore'),
    (Icons.balance_rounded, 'Compare'),
    (Icons.calendar_today_outlined, 'Visits'),
    (Icons.person_outline_rounded, 'Profile'),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      extendBody: true,
      floatingActionButton: const ScreenLauncher(),
      body: IndexedStack(index: tab, children: const [
        HomeTab(),
        ExploreTab(),
        CompareTab(),
        VisitsTab(),
        ProfileTab(),
      ]),
      bottomNavigationBar: Padding(
        padding: const EdgeInsets.fromLTRB(14, 0, 14, 10),
        child: ClipRRect(
          borderRadius: BorderRadius.circular(24),
          child: BackdropFilter(
            filter: ImageFilter.blur(sigmaX: 14, sigmaY: 14),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 9),
              decoration: BoxDecoration(
                color: const Color(0xB8FFFFFF),
                borderRadius: BorderRadius.circular(24),
                border: Border.all(color: const Color(0x120B1E50)),
              ),
              child: Row(children: [
                for (var i = 0; i < _tabs.length; i++)
                  Expanded(
                    child: GestureDetector(
                      behavior: HitTestBehavior.opaque,
                      onTap: () => setState(() => tab = i),
                      child: Column(mainAxisSize: MainAxisSize.min, children: [
                        Icon(_tabs[i].$1, size: 23, color: i == tab ? C.blue : C.muted),
                        const SizedBox(height: 3),
                        Text(_tabs[i].$2, style: sans(10.5, w: 700, color: i == tab ? C.blue : C.muted)),
                      ]),
                    ),
                  ),
              ]),
            ),
          ),
        ),
      ),
    );
  }
}

/// Floating grid button that jumps to any screen in the prototype.
class ScreenLauncher extends StatelessWidget {
  const ScreenLauncher({super.key});

  static const _items = <(String, String)>[
    ('Splash', '/'), ('Onboarding', '/onboarding'), ('Login / Signup', '/login'),
    ('Property Detail', '/property'), ('Unit Selection', '/units'), ('Booking Flow', '/booking'),
    ('Loan Eligibility', '/loan'), ('Notifications', '/notifications'), ('Construction Updates', '/construction'),
    ('EMI vs Rent', '/emi-rent'), ('Area Insights', '/insights'), ('Escrow Tracker', '/escrow'),
    ('Documents Vault', '/vault'), ('Chat with Rep', '/chat'), ('Refer & Earn', '/referral'),
    ('Builder Dashboard', '/builder'), ('Upload Project (RERA)', '/upload'), ('Admin Dashboard', '/admin'),
  ];

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 66),
      child: GestureDetector(
        onTap: () => showModalBottomSheet(
          context: context,
          backgroundColor: Colors.white,
          shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(30))),
          builder: (ctx) => Padding(
            padding: const EdgeInsets.fromLTRB(18, 20, 18, 24),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              Center(
                child: Container(
                  width: 42, height: 5,
                  decoration: BoxDecoration(color: const Color(0xFFE3E6EE), borderRadius: BorderRadius.circular(3)),
                ),
              ),
              const SizedBox(height: 16),
              Text('All screens', style: serif(21)),
              Text('Jump anywhere in the LaunchNest prototype', style: sans(12.5, color: const Color(0xFF8A90A2))),
              const SizedBox(height: 14),
              Flexible(
                child: ListView(shrinkWrap: true, children: [
                  for (final (label, route) in _items)
                    GestureDetector(
                      onTap: () {
                        Navigator.of(ctx).pop();
                        Navigator.of(context).pushNamed(route);
                      },
                      child: Container(
                        padding: const EdgeInsets.all(12),
                        margin: const EdgeInsets.only(bottom: 6),
                        decoration: BoxDecoration(color: const Color(0xFFF6F7FB), borderRadius: BorderRadius.circular(15)),
                        child: Row(children: [
                          Container(
                            width: 34, height: 34,
                            decoration: BoxDecoration(color: C.blueDeep, borderRadius: BorderRadius.circular(11)),
                            child: Center(child: Text(label[0], style: sans(13, w: 800, color: Colors.white))),
                          ),
                          const SizedBox(width: 12),
                          Text(label, style: sans(14, w: 600, color: C.inkSoft)),
                        ]),
                      ),
                    ),
                ]),
              ),
            ]),
          ),
        ),
        child: Container(
          width: 42, height: 42,
          decoration: BoxDecoration(
            color: const Color(0xD10B1020),
            borderRadius: BorderRadius.circular(14),
            boxShadow: const [BoxShadow(color: Color(0x800A1E50), blurRadius: 12, offset: Offset(0, 10))],
          ),
          child: const Icon(Icons.grid_view_rounded, size: 20, color: Colors.white),
        ),
      ),
    );
  }
}

// ============================ HOME ============================

class HomeTab extends StatelessWidget {
  const HomeTab({super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final newLaunches = [
      ...projects.where((p) => p.status == 'New launch'),
      ...projects.where((p) => p.status != 'New launch'),
    ].take(4).toList();
    final ready = projects.where((p) => p.status == 'Ready to move').take(2).toList();
    final underC = projects.where((p) => p.status == 'Under construction').take(2).toList();
    final hotspots = [...projects]..sort((a, b) => b.roi.compareTo(a.roi));

    return ListView(padding: const EdgeInsets.only(bottom: 120), children: [
      // header
      Container(
        padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 12, 22, 16),
        decoration: const BoxDecoration(
          gradient: _headerGrad,
          borderRadius: BorderRadius.vertical(bottom: Radius.circular(30)),
        ),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
            GestureDetector(
              onTap: () => _citySheet(context),
              child: Row(children: [
                const Icon(Icons.place_outlined, size: 18, color: Colors.white),
                const SizedBox(width: 7),
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('LOCATION', style: sans(10, w: 600, color: const Color(0xA8FFFFFF))),
                  Row(children: [
                    Text(app.city, style: sans(15, w: 800, color: Colors.white)),
                    const Icon(Icons.keyboard_arrow_down_rounded, size: 18, color: Colors.white),
                  ]),
                ]),
              ]),
            ),
            GestureDetector(
              onTap: () => Navigator.of(context).pushNamed('/notifications'),
              child: Container(
                width: 42, height: 42,
                decoration: BoxDecoration(
                  color: const Color(0x24FFFFFF),
                  borderRadius: BorderRadius.circular(13),
                  border: Border.all(color: const Color(0x29FFFFFF)),
                ),
                child: Stack(alignment: Alignment.center, children: [
                  const Icon(Icons.notifications_none_rounded, size: 21, color: Colors.white),
                  Positioned(
                    top: 9, right: 10,
                    child: Container(
                      width: 8, height: 8,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle, color: C.emeraldNeon,
                        border: Border.all(color: C.blueDeep, width: 1.5),
                      ),
                    ),
                  ),
                ]),
              ),
            ),
          ]),
          const SizedBox(height: 18),
          RichText(
            text: TextSpan(style: serif(25, color: Colors.white, height: 1.16), children: [
              const TextSpan(text: 'Find a home worth\n'),
              TextSpan(text: 'launching', style: serif(25, color: Colors.white, italic: true)),
              const TextSpan(text: ' into.'),
            ]),
          ),
          const SizedBox(height: 14),
          GestureDetector(
            onTap: () {},
            child: Container(
              height: 54,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              decoration: BoxDecoration(
                color: const Color(0xF5FFFFFF),
                borderRadius: BorderRadius.circular(16),
                boxShadow: const [BoxShadow(color: Color(0x4D000000), blurRadius: 17, offset: Offset(0, 12))],
              ),
              child: Row(children: [
                const Icon(Icons.search_rounded, size: 20, color: C.muted),
                const SizedBox(width: 11),
                Expanded(child: Text('Search projects, builders, areas…', style: sans(14, w: 500, color: C.muted))),
                Container(
                  width: 34, height: 34,
                  decoration: BoxDecoration(color: C.blue, borderRadius: BorderRadius.circular(10)),
                  child: const Icon(Icons.tune_rounded, size: 18, color: Colors.white),
                ),
              ]),
            ),
          ),
        ]),
      ),
      // quick stats
      SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.fromLTRB(22, 16, 22, 4),
        child: Row(children: [
          _stat(const Icon(Icons.verified_user_outlined, size: 15, color: C.emerald), '12.4k RERA-verified',
              const Color(0x1A00B67A), C.emeraldDark),
          const SizedBox(width: 9),
          _stat(null, '0% brokerage', const Color(0x140A4DFF), C.blue),
          const SizedBox(width: 9),
          _stat(null, '320+ builders', C.chipBg, C.mutedDark),
        ]),
      ),
      // offer banner
      Container(
        margin: const EdgeInsets.fromLTRB(22, 14, 22, 4),
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(22),
          gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0B0F17), Color(0xFF1A2540)]),
        ),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
            decoration: BoxDecoration(color: const Color(0x3300B67A), borderRadius: BorderRadius.circular(20)),
            child: Text('LAUNCH WEEK OFFER', style: sans(10, w: 800, color: C.emeraldNeon, ls: .4)),
          ),
          const SizedBox(height: 9),
          Text('Save up to ₹4 Lakh\non token booking', style: serif(21, color: Colors.white, height: 1.1)),
          const SizedBox(height: 6),
          Text('On select new launches · ends soon', style: sans(12, color: const Color(0x99FFFFFF))),
        ]),
      ),
      const SectionHeader('New launches', sub: 'Fresh inventory, best prices', action: 'See all'),
      SizedBox(
        height: 292,
        child: ListView.separated(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.symmetric(horizontal: 22),
          itemCount: newLaunches.length,
          separatorBuilder: (_, __) => const SizedBox(width: 14),
          itemBuilder: (_, i) => LaunchCard(newLaunches[i]),
        ),
      ),
      const SectionHeader('Ready to move', action: 'See all'),
      Padding(
        padding: const EdgeInsets.symmetric(horizontal: 22),
        child: Column(children: [for (final p in ready) Padding(padding: const EdgeInsets.only(bottom: 13), child: RowCard(p))]),
      ),
      // hotspots
      Container(
        margin: const EdgeInsets.fromLTRB(22, 11, 22, 0),
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(22),
          gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF04130D), Color(0xFF0B3D2E)]),
        ),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            const Icon(Icons.trending_up_rounded, size: 18, color: C.emeraldNeon),
            const SizedBox(width: 8),
            Text('Investment hotspots', style: serif(19, color: Colors.white)),
            const Spacer(),
            GestureDetector(
              onTap: () => Navigator.of(context).pushNamed('/insights'),
              child: Text('Insights →', style: sans(12, w: 700, color: C.mint)),
            ),
          ]),
          const SizedBox(height: 14),
          SizedBox(
            height: 172,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              itemCount: 3,
              separatorBuilder: (_, __) => const SizedBox(width: 11),
              itemBuilder: (_, i) {
                final p = hotspots[i];
                return GestureDetector(
                  onTap: () => openDetail(context, p.id),
                  child: Container(
                    width: 148,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0x12FFFFFF),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: const Color(0x1AFFFFFF)),
                    ),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      GradBox(p.grad, height: 68, radius: BorderRadius.circular(11)),
                      const SizedBox(height: 10),
                      Text(p.name, style: sans(13, w: 800, color: Colors.white), maxLines: 1, overflow: TextOverflow.ellipsis),
                      Text(p.area, style: sans(11, color: const Color(0x8CFFFFFF))),
                      const Spacer(),
                      Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                        Text('Est. ROI', style: sans(11, color: const Color(0x99FFFFFF))),
                        Text('${p.roi}%', style: sans(14, w: 800, color: C.emeraldNeon)),
                      ]),
                    ]),
                  ),
                );
              },
            ),
          ),
        ]),
      ),
      const SectionHeader('Under construction', action: 'See all'),
      Padding(
        padding: const EdgeInsets.symmetric(horizontal: 22),
        child: Column(children: [for (final p in underC) Padding(padding: const EdgeInsets.only(bottom: 13), child: ProgressCard(p))]),
      ),
      const SizedBox(height: 16),
      Center(child: Text('All projects verified against the RERA registry', style: sans(11, w: 600, color: C.faint, ls: .3))),
    ]);
  }

  Widget _stat(Widget? icon, String label, Color bg, Color fg) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
        decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(30)),
        child: Row(children: [
          if (icon != null) ...[icon, const SizedBox(width: 8)],
          Text(label, style: sans(12, w: 700, color: fg)),
        ]),
      );

  void _citySheet(BuildContext context) {
    final app = context.read<AppState>();
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(28))),
      builder: (ctx) => Padding(
        padding: const EdgeInsets.fromLTRB(18, 20, 18, 30),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text('Choose city', style: serif(21)),
          const SizedBox(height: 14),
          for (final c in cityOptions)
            GestureDetector(
              onTap: () {
                app.setCity(c);
                Navigator.of(ctx).pop();
              },
              child: Container(
                padding: const EdgeInsets.all(14),
                margin: const EdgeInsets.only(bottom: 7),
                decoration: BoxDecoration(
                  color: c == app.city ? const Color(0x120A4DFF) : const Color(0xFFF6F7FB),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: Row(children: [
                  Icon(Icons.place_outlined, size: 18, color: c == app.city ? C.blue : C.muted),
                  const SizedBox(width: 11),
                  Text(c, style: sans(14.5, w: 700, color: c == app.city ? C.blue : C.inkSoft)),
                  const Spacer(),
                  if (c == app.city) const Icon(Icons.check_circle_rounded, size: 20, color: C.blue),
                ]),
              ),
            ),
        ]),
      ),
    );
  }
}

// ============================ EXPLORE ============================

class ExploreTab extends StatefulWidget {
  const ExploreTab({super.key});
  @override
  State<ExploreTab> createState() => _ExploreTabState();
}

class _ExploreTabState extends State<ExploreTab> {
  String status = 'All';
  bool mapMode = false;

  @override
  Widget build(BuildContext context) {
    final list = projects.where((p) => status == 'All' || p.status == status).toList();
    return Column(children: [
      Container(
        padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 8, 20, 12),
        decoration: const BoxDecoration(
          color: Color(0xF5FBFBFD),
          border: Border(bottom: BorderSide(color: Color(0x0D0B1E50))),
        ),
        child: Column(children: [
          Row(children: [
            Expanded(
              child: Container(
                height: 48,
                padding: const EdgeInsets.symmetric(horizontal: 14),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: C.borderInput, width: 1.5),
                ),
                child: Row(children: [
                  const Icon(Icons.search_rounded, size: 18, color: C.muted),
                  const SizedBox(width: 9),
                  Text('Area, project or builder', style: sans(13.5, color: C.muted)),
                ]),
              ),
            ),
            const SizedBox(width: 10),
            GestureDetector(
              onTap: () => setState(() => mapMode = !mapMode),
              child: Container(
                height: 48,
                padding: const EdgeInsets.symmetric(horizontal: 15),
                decoration: BoxDecoration(color: C.ink, borderRadius: BorderRadius.circular(14)),
                child: Row(children: [
                  Icon(mapMode ? Icons.view_agenda_outlined : Icons.map_outlined, size: 17, color: Colors.white),
                  const SizedBox(width: 6),
                  Text(mapMode ? 'List' : 'Map', style: sans(13, w: 800, color: Colors.white)),
                ]),
              ),
            ),
          ]),
          const SizedBox(height: 13),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(children: [
              for (final c in ['All', 'New launch', 'Ready to move', 'Under construction'])
                Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: Chip2(c, c == status, () => setState(() => status = c)),
                ),
            ]),
          ),
        ]),
      ),
      Expanded(
        child: mapMode ? _map(list) : _grid(list),
      ),
    ]);
  }

  Widget _grid(List<Project> list) => GridView.builder(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 120),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2, mainAxisSpacing: 13, crossAxisSpacing: 13, mainAxisExtent: 226,
        ),
        itemCount: list.length,
        itemBuilder: (_, i) => GridCard(list[i]),
      );

  Widget _map(List<Project> list) {
    const pins = [('p1', .26, .30), ('p6', .48, .62), ('p3', .64, .28), ('p4', .38, .72), ('p5', .74, .55)];
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 14, 20, 110),
      child: LayoutBuilder(
        builder: (ctx, box) => Container(
          decoration: BoxDecoration(
            color: const Color(0xFFE3EBF5),
            borderRadius: BorderRadius.circular(22),
            border: Border.all(color: C.borderInput),
          ),
          clipBehavior: Clip.antiAlias,
          child: Stack(children: [
            for (var i = 1; i < 10; i++)
              Positioned(top: i * box.maxHeight / 10, left: 0, right: 0, child: Container(height: 1, color: const Color(0x0F0A4DFF))),
            for (var i = 1; i < 9; i++)
              Positioned(left: i * box.maxWidth / 9, top: 0, bottom: 0, child: Container(width: 1, color: const Color(0x0F0A4DFF))),
            for (final (id, top, left) in pins)
              Positioned(
                top: top * box.maxHeight,
                left: left * box.maxWidth - 40,
                child: GestureDetector(
                  onTap: () => openDetail(context, id),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                    decoration: BoxDecoration(color: C.ink, borderRadius: BorderRadius.circular(20)),
                    child: Text(
                      '${projectById(id).name.split(' ').first} · ${projectById(id).roi}%',
                      style: sans(11, w: 800, color: Colors.white),
                    ),
                  ),
                ),
              ),
            Positioned(
              bottom: 14, left: 14, right: 14,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 11),
                decoration: BoxDecoration(
                  color: const Color(0xD9FFFFFF),
                  borderRadius: BorderRadius.circular(15),
                  border: Border.all(color: const Color(0x99FFFFFF)),
                ),
                child: Row(children: [
                  Container(width: 7, height: 7, decoration: const BoxDecoration(shape: BoxShape.circle, color: C.emerald)),
                  const SizedBox(width: 10),
                  Text('${list.length} verified projects in view', style: sans(12, w: 700)),
                ]),
              ),
            ),
          ]),
        ),
      ),
    );
  }
}

// ============================ COMPARE ============================

class CompareTab extends StatelessWidget {
  const CompareTab({super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final a = projectById(app.compareIds.$1);
    final b = projectById(app.compareIds.$2);
    final winner = a.roi >= b.roi ? a : b;
    final rows = <(String, String, String, int)>[
      ('Starting price', fmt(a.price), fmt(b.price), 0),
      ('Configurations', a.bhk, b.bhk, 0),
      ('Possession', a.possession, b.possession, 0),
      ('Est. ROI', '${a.roi}%', '${b.roi}%', a.roi >= b.roi ? 1 : 2),
      ('Builder rating', '★ ${a.rating}', '★ ${b.rating}', a.rating >= b.rating ? 1 : 2),
      ('Construction', '${a.progress}%', '${b.progress}%', 0),
      ('RERA ID', a.rera, b.rera, 0),
      ('Amenities', '${a.amenities.length} listed', '${b.amenities.length} listed', 0),
    ];

    return ListView(
      padding: EdgeInsets.fromLTRB(18, MediaQuery.of(context).padding.top + 14, 18, 120),
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 4),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Compare projects', style: serif(25)),
            const SizedBox(height: 4),
            Text('Side-by-side on what matters for investors.', style: sans(13, color: C.muted)),
          ]),
        ),
        const SizedBox(height: 16),
        Row(children: [
          Expanded(child: _head(context, a)),
          Container(
            width: 30, height: 30,
            margin: const EdgeInsets.symmetric(horizontal: 8),
            decoration: const BoxDecoration(shape: BoxShape.circle, color: C.ink),
            child: Center(child: Text('VS', style: sans(10, w: 800, color: Colors.white))),
          ),
          Expanded(child: _head(context, b)),
        ]),
        const SizedBox(height: 18),
        Container(
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: C.border),
          ),
          child: Column(children: [
            for (final (k, va, vb, hi) in rows)
              Container(
                decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: C.chipBg))),
                padding: const EdgeInsets.symmetric(vertical: 9),
                child: Column(children: [
                  Text(k.toUpperCase(), style: sans(10, w: 800, color: C.faint, ls: .4)),
                  const SizedBox(height: 4),
                  Row(children: [
                    Expanded(child: Text(va, textAlign: TextAlign.center, style: sans(13, w: 800, color: hi == 1 ? C.emeraldDark : C.ink))),
                    Container(width: 1, height: 16, color: C.chipBg),
                    Expanded(child: Text(vb, textAlign: TextAlign.center, style: sans(13, w: 800, color: hi == 2 ? C.emeraldDark : C.ink))),
                  ]),
                ]),
              ),
          ]),
        ),
        const SizedBox(height: 16),
        Row(children: [
          for (final p in [a, b]) ...[
            Expanded(
              child: GestureDetector(
                onTap: () => openDetail(context, p.id),
                child: Container(
                  height: 50,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: C.borderInput, width: 1.5),
                  ),
                  child: Center(child: Text('View ${p.name.split(' ').first}', style: sans(13, w: 800))),
                ),
              ),
            ),
            if (p == a) const SizedBox(width: 11),
          ],
        ]),
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.all(13),
          decoration: BoxDecoration(color: const Color(0x0F00B67A), borderRadius: BorderRadius.circular(14)),
          child: Row(children: [
            const Icon(Icons.trending_up_rounded, size: 20, color: C.emerald),
            const SizedBox(width: 9),
            Expanded(child: Text('${winner.name} has the higher projected ROI', style: sans(12, w: 700, color: C.emeraldDark))),
          ]),
        ),
      ],
    );
  }

  Widget _head(BuildContext context, Project p) => Container(
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(18), border: Border.all(color: C.border)),
        clipBehavior: Clip.antiAlias,
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          GradBox(p.grad, height: 90, child: const Stack(children: [Positioned(top: 7, left: 7, child: ReraBadge(label: 'RERA', small: true))])),
          Padding(
            padding: const EdgeInsets.fromLTRB(11, 10, 11, 10),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(p.name, style: sans(13, w: 800), maxLines: 1, overflow: TextOverflow.ellipsis),
              const SizedBox(height: 2),
              Text(p.area, style: sans(10.5, color: C.muted)),
            ]),
          ),
        ]),
      );
}

// ============================ VISITS ============================

class VisitsTab extends StatefulWidget {
  const VisitsTab({super.key});
  @override
  State<VisitsTab> createState() => _VisitsTabState();
}

class _VisitsTabState extends State<VisitsTab> {
  int day = 16;
  String slot = '11:30 AM';
  static const _unavailable = {3, 6, 10, 17, 20, 24, 31};
  static const _slots = ['9:00 AM', '11:30 AM', '1:00 PM', '3:30 PM', '5:00 PM', '6:30 PM'];

  @override
  Widget build(BuildContext context) {
    final p = projectById(context.watch<AppState>().detailId);
    final wd = DateTime(2026, 7, day);
    const wdNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return Stack(children: [
      ListView(padding: const EdgeInsets.only(bottom: 190), children: [
        Container(
          padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 14, 22, 18),
          decoration: const BoxDecoration(
            gradient: _headerGrad,
            borderRadius: BorderRadius.vertical(bottom: Radius.circular(28)),
          ),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Schedule a site visit', style: serif(25, color: Colors.white)),
            const SizedBox(height: 5),
            Text('${p.name} · ${p.area}, ${p.city}', style: sans(13, color: const Color(0xB8FFFFFF))),
            const SizedBox(height: 14),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
              decoration: BoxDecoration(
                color: const Color(0x1FFFFFFF),
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: const Color(0x29FFFFFF)),
              ),
              child: Row(children: [
                const Icon(Icons.check_rounded, size: 18, color: C.emeraldNeon),
                const SizedBox(width: 8),
                Text('Free cab pickup for confirmed visits', style: sans(12, w: 600, color: Colors.white)),
              ]),
            ),
          ]),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 20, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Pick a date · July 2026', style: sans(13, w: 800)),
            const SizedBox(height: 13),
            CardBox(
              radius: 20,
              padding: const EdgeInsets.fromLTRB(14, 16, 14, 12),
              child: Column(children: [
                Row(children: [
                  for (final w in ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'])
                    Expanded(child: Center(child: Text(w, style: sans(10, w: 800, color: C.faint)))),
                ]),
                const SizedBox(height: 8),
                for (var week = 0; week < 5; week++)
                  Row(children: [
                    for (var wd2 = 0; wd2 < 7; wd2++)
                      Expanded(child: _dayCell(week * 7 + wd2 - 1)), // July 2026 starts Wednesday (2 blanks)
                  ]),
              ]),
            ),
            const SizedBox(height: 22),
            Text('Available time slots', style: sans(13, w: 800)),
            const SizedBox(height: 13),
            Wrap(spacing: 10, runSpacing: 10, children: [
              for (final t in _slots)
                GestureDetector(
                  onTap: () => setState(() => slot = t),
                  child: Container(
                    width: (MediaQuery.of(context).size.width - 64) / 3,
                    height: 46,
                    decoration: BoxDecoration(
                      color: t == slot ? C.ink : Colors.white,
                      borderRadius: BorderRadius.circular(13),
                      border: t == slot ? null : Border.all(color: C.borderInput),
                    ),
                    child: Center(child: Text(t, style: sans(12.5, w: 800, color: t == slot ? Colors.white : C.slate))),
                  ),
                ),
            ]),
            const SizedBox(height: 22),
            Text('Your builder representative', style: sans(13, w: 800)),
            const SizedBox(height: 13),
            CardBox(
              radius: 18,
              child: Row(children: [
                Container(
                  width: 52, height: 52,
                  decoration: const BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0A2540), Color(0xFF3B6FD4)]),
                  ),
                  child: Center(child: Text('PK', style: sans(18, w: 800, color: Colors.white))),
                ),
                const SizedBox(width: 13),
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Row(children: [
                      Text('Priya Kulkarni', style: sans(14.5, w: 800)),
                      const SizedBox(width: 5),
                      const Icon(Icons.verified_rounded, size: 15, color: C.blue),
                    ]),
                    const SizedBox(height: 2),
                    Text('Sales lead · ${p.builder} · ★ 4.9', style: sans(11.5, color: C.muted)),
                  ]),
                ),
                for (final (ic, bg, fg) in [
                  (Icons.call_outlined, const Color(0x1A00B67A), C.emerald),
                  (Icons.chat_bubble_outline_rounded, const Color(0x140A4DFF), C.blue)
                ])
                  GestureDetector(
                    onTap: () => Navigator.of(context).pushNamed('/chat'),
                    child: Container(
                      width: 38, height: 38,
                      margin: const EdgeInsets.only(left: 8),
                      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(11)),
                      child: Icon(ic, size: 18, color: fg),
                    ),
                  ),
              ]),
            ),
          ]),
        ),
      ]),
      Positioned(
        left: 18, right: 18, bottom: 96,
        child: Container(
          height: 56,
          padding: const EdgeInsets.only(left: 20, right: 8),
          decoration: BoxDecoration(
            color: C.blue,
            borderRadius: BorderRadius.circular(16),
            boxShadow: [BoxShadow(color: C.blue.withValues(alpha: .45), blurRadius: 16, offset: const Offset(0, 12))],
          ),
          child: Row(children: [
            Expanded(
              child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('${wdNames[wd.weekday - 1]} $day Jul · $slot', style: sans(11, w: 600, color: const Color(0xB3FFFFFF))),
                Text('Confirm visit', style: sans(15, w: 800, color: Colors.white)),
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
    ]);
  }

  Widget _dayCell(int d) {
    if (d < 1 || d > 31) return const SizedBox(height: 44);
    final off = _unavailable.contains(d);
    final sel = d == day;
    return GestureDetector(
      onTap: off ? null : () => setState(() => day = d),
      child: Container(
        height: 44,
        margin: const EdgeInsets.all(2),
        decoration: BoxDecoration(color: sel ? C.blue : null, borderRadius: BorderRadius.circular(11)),
        child: Center(
          child: Text('$d', style: sans(13, w: 700, color: sel ? Colors.white : off ? const Color(0xFFD6DAE4) : C.inkSoft)),
        ),
      ),
    );
  }
}

// ============================ PROFILE ============================

class ProfileTab extends StatelessWidget {
  const ProfileTab({super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final booked = projectById(app.detailId);
    final saved = projects.where((p) => app.savedIds.contains(p.id)).toList();
    final menu = <(String, String, Color, Color, String)>[
      ('Escrow tracker', 'Token in RERA escrow · on time', C.emerald, const Color(0x1A00B67A), '/escrow'),
      ('My documents', 'KYC, agreements, receipts', C.blue, const Color(0x140A4DFF), '/vault'),
      ('Loan status', 'HDFC · ₹1.2 Cr sanctioned', C.purple, const Color(0x1A6C47B6), '/loan'),
      ('Refer & earn', '₹50,000 per successful booking', C.amber, const Color(0x1FE08A2B), '/referral'),
      ('Notifications', 'Price drops & updates', C.red, const Color(0x1AFF4D6D), '/notifications'),
    ];

    return ListView(padding: const EdgeInsets.only(bottom: 120), children: [
      Container(
        padding: EdgeInsets.fromLTRB(22, MediaQuery.of(context).padding.top + 14, 22, 26),
        decoration: const BoxDecoration(
          gradient: _headerGrad,
          borderRadius: BorderRadius.vertical(bottom: Radius.circular(30)),
        ),
        child: Column(children: [
          Row(children: [
            Container(
              width: 62, height: 62,
              decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20)),
              child: Center(child: Text('RS', style: sans(22, w: 800, color: C.blueDeep))),
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [
                  Text('Rahul Sharma', style: sans(18, w: 800, color: Colors.white)),
                  const SizedBox(width: 6),
                  const Icon(Icons.verified_rounded, size: 16, color: C.emeraldNeon),
                ]),
                const SizedBox(height: 2),
                Text('+91 98765 43210 · KYC verified', style: sans(12.5, color: const Color(0xB8FFFFFF))),
              ]),
            ),
            Container(
              width: 38, height: 38,
              decoration: BoxDecoration(color: const Color(0x24FFFFFF), borderRadius: BorderRadius.circular(12)),
              child: const Icon(Icons.settings_outlined, size: 18, color: Colors.white),
            ),
          ]),
          const SizedBox(height: 18),
          Row(children: [
            for (final (n, label) in [('${app.savedIds.length}', 'Saved'), ('1', 'Booked'), ('3', 'Visits')])
              Expanded(
                child: Container(
                  margin: EdgeInsets.only(right: label != 'Visits' ? 10 : 0),
                  padding: const EdgeInsets.symmetric(vertical: 11),
                  decoration: BoxDecoration(color: const Color(0x1FFFFFFF), borderRadius: BorderRadius.circular(14)),
                  child: Column(children: [
                    Text(n, style: sans(19, w: 800, color: Colors.white)),
                    Text(label, style: sans(10.5, color: const Color(0xB3FFFFFF))),
                  ]),
                ),
              ),
          ]),
        ]),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 20, 20, 0),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text('Booked property', style: sans(13, w: 800)),
          const SizedBox(height: 12),
          GestureDetector(
            onTap: () => openDetail(context, booked.id),
            child: Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(18),
                gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF04130D), Color(0xFF0B3D2E)]),
              ),
              child: Row(children: [
                GradBox(booked.grad, width: 56, height: 56, radius: BorderRadius.circular(14)),
                const SizedBox(width: 13),
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(booked.name, style: sans(15, w: 800, color: Colors.white)),
                    const SizedBox(height: 2),
                    Text('Unit 1203 · Token paid', style: sans(11.5, color: const Color(0x99FFFFFF))),
                    const SizedBox(height: 7),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
                      decoration: BoxDecoration(color: const Color(0x3300B67A), borderRadius: BorderRadius.circular(20)),
                      child: Text('Agreement pending', style: sans(10, w: 800, color: C.emeraldNeon)),
                    ),
                  ]),
                ),
                const Icon(Icons.chevron_right_rounded, size: 22, color: Color(0x99FFFFFF)),
              ]),
            ),
          ),
          const SizedBox(height: 18),
          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
            Text('Saved projects', style: sans(13, w: 800)),
            Text('${saved.length} homes', style: sans(11, color: C.muted)),
          ]),
          const SizedBox(height: 12),
        ]),
      ),
      SizedBox(
        height: 190,
        child: ListView.separated(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.symmetric(horizontal: 20),
          itemCount: saved.length,
          separatorBuilder: (_, __) => const SizedBox(width: 12),
          itemBuilder: (_, i) {
            final p = saved[i];
            return GestureDetector(
              onTap: () => openDetail(context, p.id),
              child: Container(
                width: 170,
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: C.border)),
                clipBehavior: Clip.antiAlias,
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  GradBox(p.grad, height: 96),
                  Padding(
                    padding: const EdgeInsets.fromLTRB(11, 10, 11, 10),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(p.name, style: sans(13, w: 800), maxLines: 1, overflow: TextOverflow.ellipsis),
                      Text(p.area, style: sans(10.5, color: C.muted)),
                      const SizedBox(height: 6),
                      Text(fmt(p.price), style: sans(13, w: 800, color: C.blue)),
                    ]),
                  ),
                ]),
              ),
            );
          },
        ),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 18, 20, 0),
        child: Column(children: [
          for (final (label, sub, fg, bg, route) in menu)
            GestureDetector(
              onTap: () => Navigator.of(context).pushNamed(route),
              child: Container(
                padding: const EdgeInsets.all(14),
                margin: const EdgeInsets.only(bottom: 9),
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: C.border)),
                child: Row(children: [
                  Container(
                    width: 40, height: 40,
                    decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(12)),
                    child: Center(child: Container(width: 8, height: 8, decoration: BoxDecoration(shape: BoxShape.circle, color: fg))),
                  ),
                  const SizedBox(width: 13),
                  Expanded(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(label, style: sans(13.5, w: 800)),
                      const SizedBox(height: 1),
                      Text(sub, style: sans(11, color: C.muted)),
                    ]),
                  ),
                  const Icon(Icons.chevron_right_rounded, size: 20, color: C.faint),
                ]),
              ),
            ),
        ]),
      ),
    ]);
  }
}
