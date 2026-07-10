/** Shared contract — identical to the mobile apps' ReraRecord/ReraVerdict. */

export interface ReraRecord {
  id: string;
  projectName: string;
  promoter: string;
  state: string;
  district: string;
  /** Free-form as published by the portal, e.g. "30/12/2027" or "Dec 2027" */
  validTill: string;
  status: 'registered' | 'expired' | 'revoked' | 'lapsed';
  /** Where this record came from */
  source: 'seed' | 'bulk_list' | 'live_scrape' | 'manual';
  /** Epoch ms when we last confirmed this against the portal */
  fetchedAt: number;
}

export type VerdictStatus = 'verified' | 'mismatch' | 'manual_review' | 'invalid_format';

export interface ReraVerdict {
  status: VerdictStatus;
  record?: ReraRecord;
  reason?: string;
  /** cache | live | none — how the answer was produced */
  via: 'cache' | 'live' | 'none';
}
