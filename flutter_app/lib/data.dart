/// Mock data model + RERA verification service.
library;

class Project {
  final String id, name, builder, city, area, bhk, status, rera, possession;
  final int price, progress, reviews;
  final double roi, rating;
  final List<int> grad; // 3 gradient stops as 0xFFxxxxxx ints
  final List<String> amenities;
  const Project({
    required this.id, required this.name, required this.builder, required this.city,
    required this.area, required this.price, required this.bhk, required this.status,
    required this.rera, required this.progress, required this.roi, required this.possession,
    required this.rating, required this.reviews, required this.grad, required this.amenities,
  });
}

const projects = <Project>[
  Project(
    id: 'p1', name: 'Meridian Skyline', builder: 'Auric Developers', city: 'Mumbai',
    area: 'Worli', price: 24000000, bhk: '2,3,4 BHK', status: 'Under construction',
    rera: 'P51800012345', progress: 62, roi: 9.2, possession: 'Dec 2026', rating: 4.8,
    reviews: 214, grad: [0xFF0A2540, 0xFF143A6B, 0xFF3B6FD4],
    amenities: ['Infinity pool', 'Sky lounge', 'Concierge', 'EV charging', 'Gym', 'Spa', 'Co-working', 'Landscaped deck'],
  ),
  Project(
    id: 'p2', name: 'Sterling Bayview', builder: 'Sterling Habitat', city: 'Bengaluru',
    area: 'Whitefield', price: 9800000, bhk: '2,3 BHK', status: 'Ready to move',
    rera: 'PRM/KA/RERA/1251', progress: 100, roi: 7.8, possession: 'Ready', rating: 4.6,
    reviews: 188, grad: [0xFF0B3D2E, 0xFF0F6B4F, 0xFF39C98A],
    amenities: ['Clubhouse', 'Pool', 'Gym', 'Kids play', 'Jogging track', 'Security', 'EV charging', 'Amphitheatre'],
  ),
  Project(
    id: 'p3', name: 'Vantage One', builder: 'Vantage Realty', city: 'Pune',
    area: 'Kharadi', price: 8500000, bhk: '1,2,3 BHK', status: 'New launch',
    rera: 'P52100031987', progress: 18, roi: 11.4, possession: 'Jun 2027', rating: 4.7,
    reviews: 96, grad: [0xFF2A2440, 0xFF574B7A, 0xFFB9A8DF],
    amenities: ['Rooftop deck', 'Co-working', 'Gym', 'Pool', 'Cafe', 'EV charging', 'Smart homes', 'Pet park'],
  ),
  Project(
    id: 'p4', name: 'Northwind Greens', builder: 'Northwind Builders', city: 'Hyderabad',
    area: 'Kokapet', price: 16000000, bhk: '3,4 BHK', status: 'Under construction',
    rera: 'P02400028771', progress: 44, roi: 10.1, possession: 'Mar 2027', rating: 4.5,
    reviews: 142, grad: [0xFF102A33, 0xFF2F6470, 0xFF86C9D6],
    amenities: ['Forest trail', 'Pool', 'Clubhouse', 'Gym', 'Yoga deck', 'EV charging', 'Sports court', 'Spa'],
  ),
  Project(
    id: 'p5', name: 'Aurelia Heights', builder: 'Meridian Group', city: 'Gurugram',
    area: 'Golf Course Ext', price: 31000000, bhk: '3,4 BHK', status: 'New launch',
    rera: 'GGM/742/2024', progress: 8, roi: 12.6, possession: 'Dec 2027', rating: 4.9,
    reviews: 64, grad: [0xFF3A2A1E, 0xFF8A5530, 0xFFE6A86A],
    amenities: ['Private theatre', 'Sky pool', 'Concierge', 'Valet', 'Spa', 'Wine lounge', 'EV charging', 'Helipad view'],
  ),
  Project(
    id: 'p6', name: 'The Quay Residences', builder: 'Sterling Habitat', city: 'Mumbai',
    area: 'Mahalaxmi', price: 42000000, bhk: '4 BHK', status: 'Ready to move',
    rera: 'P51900018822', progress: 100, roi: 8.4, possession: 'Ready', rating: 4.8,
    reviews: 121, grad: [0xFF24303A, 0xFF46586A, 0xFF9FB2C4],
    amenities: ['Sea-view deck', 'Infinity pool', 'Concierge', 'Spa', 'Gym', 'Library', 'EV charging', 'Banquet'],
  ),
];

const cityOptions = ['Mumbai', 'Bengaluru', 'Pune', 'Hyderabad', 'Gurugram'];

Project projectById(String id) => projects.firstWhere((p) => p.id == id, orElse: () => projects.first);

// ---------- units ----------

class Unit {
  final int num, floor, price;
  final String col, st; // st: available | reserved | booked
  const Unit(this.num, this.floor, this.col, this.st, this.price);
}

List<List<Unit>> unitRows(int base) {
  final rows = <List<Unit>>[];
  for (var f = 14; f >= 1; f--) {
    final cols = <Unit>[];
    for (var ci = 0; ci < 4; ci++) {
      final seed = (f * 7 + ci * 5) % 11;
      final st = f >= 13 ? 'reserved' : seed < 6 ? 'available' : seed < 9 ? 'booked' : 'reserved';
      cols.add(Unit(f * 100 + ci + 1, f, 'ABCD'[ci], st, base + (f - 1) * 180000 + ci * 900000));
    }
    rows.add(cols);
  }
  return rows;
}

({List<(String, int)> lines, int total, int token}) unitBreakdown(int price) {
  final stamp = (price * .06).round(), gst = (price * .05).round(), plc = (price * .03).round();
  const other = 350000;
  return (
    lines: [
      ('Base price', price),
      ('PLC (preferential location)', plc),
      ('GST (5%)', gst),
      ('Stamp duty & registration', stamp),
      ('Other charges', other),
    ],
    total: price + stamp + gst + plc + other,
    token: (price * .05).round(),
  );
}

// ---------- RERA verification service ----------
// No official public API exists. In production `verifyRera` calls a backend
// answering from (1) a rera_registrations table bulk-ingested from the state
// portals' published lists (primary), (2) an on-demand portal scraper as
// fallback, (3) a manual-review queue in the Admin Dashboard. The contract
// below is unchanged by that swap.

class ReraRecord {
  final String id, projectName, promoter, state, district, validTill, status;
  const ReraRecord(this.id, this.projectName, this.promoter, this.state, this.district, this.validTill, this.status);
}

class ReraVerdict {
  final String status; // verified | mismatch | manual_review | invalid_format
  final ReraRecord? record;
  final String? reason;
  const ReraVerdict(this.status, {this.record, this.reason});
}

const _formats = <(String, String)>[
  ('Maharashtra', r'^P[59]\d{10}$'),
  ('Telangana', r'^P[0-2]\d{10}$'),
  ('Uttar Pradesh', r'^UPRERAPRJ\d{4,10}$'),
  ('Karnataka', r'^PRM/KA/RERA/\d+(/.+)?$'),
  ('Haryana', r'^(RC|GGM|HRERA|RERA-GRG)[/-].+'),
  ('Delhi', r'^DLRERA\d{4}[A-Z]\d+$'),
  ('Tamil Nadu', r'^TN/\d+/.+'),
  ('Gujarat', r'^PR/GJ/.+'),
  ('Madhya Pradesh', r'^P-[A-Z]{3}-\d{2}-\d+$'),
];

String _norm(String id) => id.trim().toUpperCase().replaceAll(RegExp(r'\s+'), '');

String? detectState(String id) {
  final c = _norm(id);
  for (final (state, re) in _formats) {
    if (RegExp(re, caseSensitive: false).hasMatch(c)) return state;
  }
  return null;
}

bool isPlausibleRera(String id) {
  final c = _norm(id);
  return c.length >= 8 && RegExp(r'^[A-Z0-9/\-.]+$').hasMatch(c);
}

const _registry = <ReraRecord>[
  ReraRecord('P51800012345', 'Meridian Skyline', 'Auric Developers', 'Maharashtra', 'Mumbai City', 'Dec 2027', 'registered'),
  ReraRecord('P51900018822', 'The Quay Residences', 'Sterling Habitat', 'Maharashtra', 'Mumbai City', 'Mar 2027', 'registered'),
  ReraRecord('P52100031987', 'Vantage One', 'Vantage Realty', 'Maharashtra', 'Pune', 'Jun 2028', 'registered'),
  ReraRecord('P51800047761', 'Auric Bayside', 'Auric Developers', 'Maharashtra', 'Mumbai Suburban', 'Sep 2028', 'registered'),
  ReraRecord('P51700002210', 'Old Harbour Towers', 'Harbour Estates', 'Maharashtra', 'Thane', 'Jan 2024', 'expired'),
];

bool _similar(String a, String b) {
  final na = a.toLowerCase().replaceAll(RegExp(r'[^a-z0-9]'), '');
  final nb = b.toLowerCase().replaceAll(RegExp(r'[^a-z0-9]'), '');
  return na.contains(nb) || nb.contains(na);
}

Future<ReraVerdict> verifyRera(String id, String claimedPromoter) async {
  final clean = _norm(id);
  if (!isPlausibleRera(clean)) {
    return const ReraVerdict('invalid_format',
        reason: 'Too short or contains characters no RERA registry uses — double-check the number');
  }
  final state = detectState(clean);
  await Future.delayed(const Duration(milliseconds: 1400));
  ReraRecord? record;
  for (final r in _registry) {
    if (r.id == clean) record = r;
  }
  if (record == null) {
    return ReraVerdict('manual_review',
        reason: state != null
            ? '$state RERA number not in our registry snapshot — queued for admin verification'
            : 'Format not matched to a known state registry — queued for admin verification');
  }
  if (record.status != 'registered') {
    return ReraVerdict('mismatch', record: record, reason: 'Registration is ${record.status} (valid till ${record.validTill})');
  }
  if (!_similar(record.promoter, claimedPromoter)) {
    return ReraVerdict('mismatch', record: record, reason: 'Registered promoter is "${record.promoter}", which doesn\'t match your builder profile');
  }
  return ReraVerdict('verified', record: record);
}
