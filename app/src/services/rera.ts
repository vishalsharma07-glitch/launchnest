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

/** Registration-number shapes per state; used to route to the right registry. */
const STATE_FORMATS: { state: string; re: RegExp }[] = [
  { state: 'Maharashtra', re: /^P5\d{10}$/i },
  { state: 'Karnataka', re: /^PRM\/KA\/RERA\/\d{3,6}$/i },
  { state: 'Telangana', re: /^P0\d{10}$/i },
  { state: 'Haryana', re: /^(GGM|RC)\/\d{2,4}\/\d{4}$/i },
];

export function detectState(id: string): string | null {
  const clean = id.trim().toUpperCase();
  return STATE_FORMATS.find((f) => f.re.test(clean))?.state ?? null;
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
  const clean = id.trim().toUpperCase();
  const state = detectState(clean);
  if (!state) {
    return { status: 'invalid_format', reason: 'Not a recognised RERA registration number format' };
  }

  // simulated network/lookup latency
  await new Promise((r) => setTimeout(r, 1400));

  const record = REGISTRY.find((r) => r.id === clean);
  if (!record) {
    // In production: fall through to the live-portal scraper before queueing.
    return { status: 'manual_review', reason: `${state} RERA number not in our registry snapshot — queued for admin verification` };
  }
  if (record.status !== 'registered') {
    return { status: 'mismatch', record, reason: `Registration is ${record.status} (valid till ${record.validTill})` };
  }
  if (!similar(record.promoter, claimedPromoter)) {
    return { status: 'mismatch', record, reason: `Registered promoter is "${record.promoter}", which doesn't match your builder profile` };
  }
  return { status: 'verified', record };
}
