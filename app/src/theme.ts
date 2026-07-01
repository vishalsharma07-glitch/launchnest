export const colors = {
  blue: '#0A4DFF',
  blueDeep: '#0a2bb0',
  blueDark: '#10306e',
  emerald: '#00B67A',
  emeraldDark: '#0b8a5c',
  emeraldNeon: '#00ff9d',
  ink: '#0b0f17',
  inkSoft: '#1a1f2e',
  bg: '#fbfbfd',
  bgDark: '#0a0d16',
  card: '#ffffff',
  border: '#eef0f5',
  borderInput: '#e6e9f0',
  muted: '#9aa0b2',
  mutedDark: '#6b7180',
  slate: '#4a5468',
  faint: '#c2c7d2',
  chipBg: '#f1f3f8',
  amber: '#e08a2b',
  gold: '#ffb020',
  red: '#ff4d6d',
  redSoft: '#ff7a90',
  purple: '#6c47b6',
  blueLink: '#5b8cff',
  mintOnDark: '#9fffd8',
};

export const font = {
  serif: 'Newsreader_500Medium',
  serifItalic: 'Newsreader_500Medium_Italic',
  serifRegular: 'Newsreader_400Regular',
  serifRegularItalic: 'Newsreader_400Regular_Italic',
  sans: 'Manrope_400Regular',
  sansMedium: 'Manrope_500Medium',
  sansSemiBold: 'Manrope_600SemiBold',
  sansBold: 'Manrope_700Bold',
  sansExtraBold: 'Manrope_800ExtraBold',
};

/** Indian currency label: ₹2.4 Cr / ₹98 L / ₹1,23,456 */
export function fmt(n: number): string {
  if (n >= 1e7) {
    const v = Math.round((n / 1e7) * 100) / 100;
    return `₹${v} Cr`;
  }
  if (n >= 1e5) return `₹${Math.round(n / 1e5)} L`;
  return `₹${fmtC(n)}`;
}

/** Grouped per Indian numbering: 1,89,00,000 */
export function fmtC(n: number): string {
  return Math.round(n).toLocaleString('en-IN');
}

export function statusColor(s: string): string {
  return s === 'New launch' ? colors.blue : s === 'Ready to move' ? colors.emerald : colors.amber;
}

export function statusBg(s: string): string {
  return s === 'New launch'
    ? 'rgba(10,77,255,.10)'
    : s === 'Ready to move'
      ? 'rgba(0,182,122,.12)'
      : 'rgba(224,138,43,.13)';
}

export function emiCalc(P: number, annual: number, years: number): number {
  const r = annual / 100 / 12;
  const n = years * 12;
  return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export function loanFromEmi(emi: number, annual: number, years: number): number {
  const r = annual / 100 / 12;
  const n = years * 12;
  return (emi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
}
