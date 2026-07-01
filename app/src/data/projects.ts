export interface Project {
  id: string;
  name: string;
  builder: string;
  verified: boolean;
  city: string;
  area: string;
  price: number;
  bhk: string;
  status: 'New launch' | 'Ready to move' | 'Under construction';
  rera: string;
  progress: number;
  roi: number;
  possession: string;
  rating: number;
  reviews: number;
  /** [top, mid, bottom] stops of the 160° gradient fill used in place of photos */
  grad: [string, string, string];
  amenities: string[];
}

export const projects: Project[] = [
  {
    id: 'p1', name: 'Meridian Skyline', builder: 'Auric Developers', verified: true,
    city: 'Mumbai', area: 'Worli', price: 24000000, bhk: '2,3,4 BHK',
    status: 'Under construction', rera: 'P51800012345', progress: 62, roi: 9.2,
    possession: 'Dec 2026', rating: 4.8, reviews: 214,
    grad: ['#0a2540', '#143a6b', '#3b6fd4'],
    amenities: ['Infinity pool', 'Sky lounge', 'Concierge', 'EV charging', 'Gym', 'Spa', 'Co-working', 'Landscaped deck'],
  },
  {
    id: 'p2', name: 'Sterling Bayview', builder: 'Sterling Habitat', verified: true,
    city: 'Bengaluru', area: 'Whitefield', price: 9800000, bhk: '2,3 BHK',
    status: 'Ready to move', rera: 'PRM/KA/RERA/1251', progress: 100, roi: 7.8,
    possession: 'Ready', rating: 4.6, reviews: 188,
    grad: ['#0b3d2e', '#0f6b4f', '#39c98a'],
    amenities: ['Clubhouse', 'Pool', 'Gym', 'Kids play', 'Jogging track', 'Security', 'EV charging', 'Amphitheatre'],
  },
  {
    id: 'p3', name: 'Vantage One', builder: 'Vantage Realty', verified: true,
    city: 'Pune', area: 'Kharadi', price: 8500000, bhk: '1,2,3 BHK',
    status: 'New launch', rera: 'P52100031987', progress: 18, roi: 11.4,
    possession: 'Jun 2027', rating: 4.7, reviews: 96,
    grad: ['#2a2440', '#574b7a', '#b9a8df'],
    amenities: ['Rooftop deck', 'Co-working', 'Gym', 'Pool', 'Cafe', 'EV charging', 'Smart homes', 'Pet park'],
  },
  {
    id: 'p4', name: 'Northwind Greens', builder: 'Northwind Builders', verified: true,
    city: 'Hyderabad', area: 'Kokapet', price: 16000000, bhk: '3,4 BHK',
    status: 'Under construction', rera: 'P02400028771', progress: 44, roi: 10.1,
    possession: 'Mar 2027', rating: 4.5, reviews: 142,
    grad: ['#102a33', '#2f6470', '#86c9d6'],
    amenities: ['Forest trail', 'Pool', 'Clubhouse', 'Gym', 'Yoga deck', 'EV charging', 'Sports court', 'Spa'],
  },
  {
    id: 'p5', name: 'Aurelia Heights', builder: 'Meridian Group', verified: true,
    city: 'Gurugram', area: 'Golf Course Ext', price: 31000000, bhk: '3,4 BHK',
    status: 'New launch', rera: 'GGM/742/2024', progress: 8, roi: 12.6,
    possession: 'Dec 2027', rating: 4.9, reviews: 64,
    grad: ['#3a2a1e', '#8a5530', '#e6a86a'],
    amenities: ['Private theatre', 'Sky pool', 'Concierge', 'Valet', 'Spa', 'Wine lounge', 'EV charging', 'Helipad view'],
  },
  {
    id: 'p6', name: 'The Quay Residences', builder: 'Sterling Habitat', verified: true,
    city: 'Mumbai', area: 'Mahalaxmi', price: 42000000, bhk: '4 BHK',
    status: 'Ready to move', rera: 'P51900018822', progress: 100, roi: 8.4,
    possession: 'Ready', rating: 4.8, reviews: 121,
    grad: ['#24303a', '#46586a', '#9fb2c4'],
    amenities: ['Sea-view deck', 'Infinity pool', 'Concierge', 'Spa', 'Gym', 'Library', 'EV charging', 'Banquet'],
  },
];

export const cityOptions = ['Mumbai', 'Bengaluru', 'Pune', 'Hyderabad', 'Gurugram'];

export function projectById(id: string): Project {
  return projects.find((p) => p.id === id) ?? projects[0];
}

export type UnitStatus = 'available' | 'reserved' | 'booked';

export interface Unit {
  num: number;
  floor: number;
  col: string;
  st: UnitStatus;
  price: number;
}

export interface UnitRow {
  f: number;
  cols: Unit[];
}

/** Deterministic 14-floor × A–D availability grid, seeded like the prototype. */
export function unitRows(base: number): UnitRow[] {
  const rows: UnitRow[] = [];
  for (let f = 14; f >= 1; f--) {
    const cols = ['A', 'B', 'C', 'D'].map((c, ci) => {
      const seed = (f * 7 + ci * 5) % 11;
      const st: UnitStatus = f >= 13 ? 'reserved' : seed < 6 ? 'available' : seed < 9 ? 'booked' : 'reserved';
      const price = base + (f - 1) * 180000 + ci * 900000;
      return { num: f * 100 + (ci + 1), floor: f, col: c, st, price };
    });
    rows.push({ f, cols });
  }
  return rows;
}

export interface PriceBreakdownLine {
  k: string;
  v: number;
}

export function unitBreakdown(price: number): { lines: PriceBreakdownLine[]; total: number; token: number } {
  const stamp = Math.round(price * 0.06);
  const gst = Math.round(price * 0.05);
  const plc = Math.round(price * 0.03);
  const other = 350000;
  return {
    lines: [
      { k: 'Base price', v: price },
      { k: 'PLC (preferential location)', v: plc },
      { k: 'GST (5%)', v: gst },
      { k: 'Stamp duty & registration', v: stamp },
      { k: 'Other charges', v: other },
    ],
    total: price + stamp + gst + plc + other,
    token: Math.round(price * 0.05),
  };
}
