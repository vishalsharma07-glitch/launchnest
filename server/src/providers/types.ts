import type { ReraRecord } from '../types.js';

export interface ReraProvider {
  readonly state: string;
  /**
   * Look the registration number up on the state portal.
   * - Resolves with a record when found.
   * - Resolves with null when the portal answered but has no such number.
   * - Rejects on network/parse failure (caller degrades to manual_review).
   */
  lookup(id: string): Promise<ReraRecord | null>;
}
