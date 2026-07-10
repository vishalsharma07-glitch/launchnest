/** Registration-number shapes per state — routing hints, never gatekeepers. */

const STATE_FORMATS: { state: string; re: RegExp }[] = [
  { state: 'Maharashtra', re: /^P[59]\d{10}$/i },
  { state: 'Telangana', re: /^P[0-2]\d{10}$/i },
  { state: 'Uttar Pradesh', re: /^UPRERAPRJ\d{4,10}$/i },
  { state: 'Karnataka', re: /^PRM\/KA\/RERA\/\d+(\/.+)?$/i },
  { state: 'Haryana', re: /^(RC|GGM|HRERA|RERA-GRG)[/-].+/i },
  { state: 'Delhi', re: /^DLRERA\d{4}[A-Z]\d+$/i },
  { state: 'Tamil Nadu', re: /^TN\/\d+\/.+/i },
  { state: 'Gujarat', re: /^PR\/GJ\/.+/i },
  { state: 'Madhya Pradesh', re: /^P-[A-Z]{3}-\d{2}-\d+$/i },
];

export function normalizeId(id: string): string {
  return id.trim().toUpperCase().replace(/\s+/g, '');
}

export function detectState(id: string): string | null {
  const clean = normalizeId(id);
  return STATE_FORMATS.find((f) => f.re.test(clean))?.state ?? null;
}

export function isPlausibleRera(id: string): boolean {
  const clean = normalizeId(id);
  return clean.length >= 8 && /^[A-Z0-9/\-.]+$/.test(clean);
}

/** Loose containment match on alphanumerics — promoter names never match exactly. */
export function namesSimilar(a: string, b: string): boolean {
  const na = a.toLowerCase().replace(/[^a-z0-9]/g, '');
  const nb = b.toLowerCase().replace(/[^a-z0-9]/g, '');
  return na.length > 0 && nb.length > 0 && (na.includes(nb) || nb.includes(na));
}
