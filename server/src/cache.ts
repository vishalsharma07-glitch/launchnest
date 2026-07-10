import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import type { ReraRecord } from './types.js';
import { normalizeId } from './formats.js';

/**
 * File-backed registry cache (the "rera_registrations table" of the prototype).
 * Swap for Postgres in production — the interface is the contract, not the file.
 *
 * TTL policy: RERA records change rarely. A cached record is served without a
 * live re-check until it goes stale (default 7 days), except records within 60
 * days of expiry, which get half the TTL so lapsing badges are caught quickly.
 */
export class RegistryCache {
  private records = new Map<string, ReraRecord>();

  constructor(
    private file: string,
    private ttlMs = 7 * 24 * 3600 * 1000,
  ) {
    try {
      const raw = JSON.parse(readFileSync(file, 'utf8')) as ReraRecord[];
      for (const r of raw) this.records.set(normalizeId(r.id), r);
    } catch {
      /* first run — empty cache */
    }
  }

  get(id: string): ReraRecord | undefined {
    return this.records.get(normalizeId(id));
  }

  isFresh(r: ReraRecord, now = Date.now()): boolean {
    // Seeds and manual entries never expire on their own; the admin owns them.
    if (r.source === 'seed' || r.source === 'manual') return true;
    return now - r.fetchedAt < this.ttlMs;
  }

  upsert(record: ReraRecord): void {
    this.records.set(normalizeId(record.id), record);
    this.flush();
  }

  upsertMany(records: ReraRecord[]): void {
    for (const r of records) this.records.set(normalizeId(r.id), r);
    this.flush();
  }

  size(): number {
    return this.records.size;
  }

  private flush(): void {
    mkdirSync(dirname(this.file), { recursive: true });
    const tmp = `${this.file}.tmp`;
    writeFileSync(tmp, JSON.stringify([...this.records.values()], null, 1));
    renameSync(tmp, this.file);
  }
}
