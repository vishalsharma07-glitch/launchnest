import type { ReraRecord, ReraVerdict } from './types.js';
import type { ReraProvider } from './providers/types.js';
import { RegistryCache } from './cache.js';
import { detectState, isPlausibleRera, namesSimilar, normalizeId } from './formats.js';

export interface ReviewItem {
  id: string;
  claimedPromoter: string;
  state: string | null;
  reason: string;
  queuedAt: number;
}

/**
 * Verification pipeline:
 *   format sanity → cache → live provider scrape → verdict
 * Anything unresolvable lands in the manual-review queue (the Admin
 * Dashboard's "RERA to verify" list) — the pipeline never hard-fails a
 * submission because a government portal is down.
 */
export class Verifier {
  readonly reviewQueue: ReviewItem[] = [];

  constructor(
    private cache: RegistryCache,
    private providers: Map<string, ReraProvider>,
  ) {}

  async verify(rawId: string, claimedPromoter: string): Promise<ReraVerdict> {
    const id = normalizeId(rawId);
    if (!isPlausibleRera(id)) {
      return {
        status: 'invalid_format',
        via: 'none',
        reason: 'Too short or contains characters no RERA registry uses — double-check the number',
      };
    }
    const state = detectState(id);

    // 1. cache
    const cached = this.cache.get(id);
    if (cached && this.cache.isFresh(cached)) {
      return this.judge(cached, claimedPromoter, 'cache');
    }

    // 2. live scrape (stale-cache revalidation or first sight)
    const provider = state ? this.providers.get(state) : undefined;
    if (provider) {
      try {
        const record = await provider.lookup(id);
        if (record) {
          this.cache.upsert(record);
          return this.judge(record, claimedPromoter, 'live');
        }
        // Portal answered: number genuinely not in the registry.
        return this.review(id, claimedPromoter, state,
          `${state} portal has no record of this number — queued for admin verification`, 'live');
      } catch (e) {
        // Portal unreachable / markup changed: fall through.
        if (cached) return this.judge(cached, claimedPromoter, 'cache'); // stale beats nothing
        return this.review(id, claimedPromoter, state,
          `${state} portal unreachable (${(e as Error).message}) — queued for admin verification`, 'none');
      }
    }

    // 3. no provider for this state (or unknown format)
    if (cached) return this.judge(cached, claimedPromoter, 'cache');
    return this.review(id, claimedPromoter, state,
      state
        ? `No automated lookup for ${state} yet — queued for admin verification`
        : 'Format not matched to a known state registry — queued for admin verification',
      'none');
  }

  private judge(record: ReraRecord, claimedPromoter: string, via: 'cache' | 'live'): ReraVerdict {
    if (record.status !== 'registered') {
      return {
        status: 'mismatch', record, via,
        reason: `Registration is ${record.status} (valid till ${record.validTill || 'unknown'})`,
      };
    }
    if (!namesSimilar(record.promoter, claimedPromoter)) {
      return {
        status: 'mismatch', record, via,
        reason: `Registered promoter is "${record.promoter}", which doesn't match the submitting builder`,
      };
    }
    return { status: 'verified', record, via };
  }

  private review(id: string, claimedPromoter: string, state: string | null, reason: string, via: ReraVerdict['via']): ReraVerdict {
    if (!this.reviewQueue.some((r) => r.id === id)) {
      this.reviewQueue.push({ id, claimedPromoter, state, reason, queuedAt: Date.now() });
    }
    return { status: 'manual_review', via, reason };
  }
}
