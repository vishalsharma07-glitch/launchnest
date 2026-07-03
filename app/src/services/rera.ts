/**
 * RERA verification service — prototype implementation.
 *
 * There is no official public RERA API. In production this module's
 * `verifyRera` is a thin client for a backend endpoint that answers from:
 *   1. rera_registrations table, bulk-ingested from the state portals'
 *      published lists of registered projects (MahaRERA publishes these) —
 *      refreshed by a scheduled job, this is the primary path;
 *   2. an on-demand scraper of the state portal's public search as fallback
 *      for numbers not yet in the cache;
 *   3. anything unresolvable → manual review queue in the Admin Dashboard.
 * The client-side contract below stays identical when that swap happens.
 */

export interface ReraRecord {
  id: string;
  projectName: string;
  promoter: string;
  state: string;
  district: string;
  validTill: string;
  status: 'registered' | 'expired' | 'revoked';
}

export type ReraVerdict =
  | { status: 'verified'; record: ReraRecord }
  | { status: 'mismatch'; record: ReraRecord; reason: string }
  | { status: 'manual_review'; reason: string }
  | { status: 'invalid_format'; reason: string };

/**
 * Registration-number shapes per state; used to route to the right registry.
 * These are routing hints, not gatekeepers — an id that matches none of them
 * still goes to manual review rather than being rejected (states revise their
 * numbering, and buyers paste ids with stray spaces/dashes all the time).
 */
const STATE_FORMATS: { state: string; re: RegExp }[] = [
  { state: 'Maharashtra', re: /^P[59]\d{10}$/i },       // e.g. P51800012345, P99000046142
  { state: 'Telangana', re: /^P[0-2]\d{10}$/i },        // e.g. P02400003404
  { state: 'Uttar Pradesh', re: /^UPRERAPRJ\d{4,10}$/i },
  { state: 'Karnataka', re: /^PRM\/KA\/RERA\/\d+(\/.+)?$/i }, // PRM/KA/RERA/1251/446/PR/…
  { state: 'Haryana', re: /^(RC|GGM|HRERA|RERA-GRG)[/-].+/i },
  { state: 'Delhi', re: /^DLRERA\d{4}[A-Z]\d+$/i },
  { state: 'Tamil Nadu', re: /^TN\/\d+\/.+/i },
  { state: 'Gujarat', re: /^PR\/GJ\/.+/i },
  { state: 'Madhya Pradesh', re: /^P-[A-Z]{3}-\d{2}-\d+$/i },
];

function normalize(id: string): string {
  return id.trim().toUpperCase().replace(/\s+/g, '');
}

export function detectState(id: string): string | null {
  const clean = normalize(id);
  return STATE_FORMATS.find((f) => f.re.test(clean))?.state ?? null;
}

/** Loose gate: long enough and made of registry-ish characters. */
export function isPlausibleRera(id: string): boolean {
  const clean = normalize(id);
  return clean.length >= 8 && /^[A-Z0-9/\-.]+$/.test(clean);
}

/** Seeded registry standing in for the bulk-ingested MahaRERA lists. */
const REGISTRY: ReraRecord[] = [
  { id: 'P51800012345', projectName: 'Meridian Skyline', promoter: 'Auric Developers', state: 'Maharashtra', district: 'Mumbai City', validTill: 'Dec 2027', status: 'registered' },
  { id: 'P51900018822', projectName: 'The Quay Residences', promoter: 'Sterling Habitat', state: 'Maharashtra', district: 'Mumbai City', validTill: 'Mar 2027', status: 'registered' },
  { id: 'P52100031987', projectName: 'Vantage One', promoter: 'Vantage Realty', state: 'Maharashtra', district: 'Pune', validTill: 'Jun 2028', status: 'registered' },
  { id: 'P51800047761', projectName: 'Auric Bayside', promoter: 'Auric Developers', state: 'Maharashtra', district: 'Mumbai Suburban', validTill: 'Sep 2028', status: 'registered' },
  { id: 'P51700002210', projectName: 'Old Harbour Towers', promoter: 'Harbour Estates', state: 'Maharashtra', district: 'Thane', validTill: 'Jan 2024', status: 'expired' },
];

function similar(a: string, b: string): boolean {
  const na = a.toLowerCase().replace(/[^a-z0-9]/g, '');
  const nb = b.toLowerCase().replace(/[^a-z0-9]/g, '');
  return na.includes(nb) || nb.includes(na);
}

/**
 * Verify a registration number against the (cached) registry and
 * cross-check the promoter the builder claims to be.
 */
export async function verifyRera(id: string, claimedPromoter: string): Promise<ReraVerdict> {
  const clean = normalize(id);
  if (!isPlausibleRera(clean)) {
    return { status: 'invalid_format', reason: 'Too short or contains characters no RERA registry uses — double-check the number' };
  }
  const state = detectState(clean);

  // simulated network/lookup latency
  await new Promise((r) => setTimeout(r, 1400));

  const record = REGISTRY.find((r) => r.id === clean);
  if (!record) {
    // In production: fall through to the live-portal scraper before queueing.
    return {
      status: 'manual_review',
      reason: state
        ? `${state} RERA number not in our registry snapshot — queued for admin verification`
        : 'Format not matched to a known state registry — queued for admin verification',
    };
  }
  if (record.status !== 'registered') {
    return { status: 'mismatch', record, reason: `Registration is ${record.status} (valid till ${record.validTill})` };
  }
  if (!similar(record.promoter, claimedPromoter)) {
    return { status: 'mismatch', record, reason: `Registered promoter is "${record.promoter}", which doesn't match your builder profile` };
  }
  return { status: 'verified', record };
}
