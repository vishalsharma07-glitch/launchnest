import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { RegistryCache } from '../src/cache.js';
import { Verifier } from '../src/verify.js';
import type { ReraProvider } from '../src/providers/types.js';
import type { ReraRecord } from '../src/types.js';

const rec = (over: Partial<ReraRecord> = {}): ReraRecord => ({
  id: 'P51800055555', projectName: 'Sunrise Palms Phase II', promoter: 'Sunrise Realty LLP',
  state: 'Maharashtra', district: 'Mumbai Suburban', validTill: '30/06/2028',
  status: 'registered', source: 'live_scrape', fetchedAt: Date.now(), ...over,
});

function makeVerifier(provider: Partial<ReraProvider> & { state?: string }, seed?: ReraRecord[]) {
  const cache = new RegistryCache(join(mkdtempSync(join(tmpdir(), 'rera-')), 'registry.json'));
  if (seed) cache.upsertMany(seed);
  const p: ReraProvider = { state: 'Maharashtra', lookup: async () => null, ...provider };
  return { verifier: new Verifier(cache, new Map([[p.state, p]])), cache };
}

test('live scrape verifies matching promoter and caches the record', async () => {
  let calls = 0;
  const { verifier, cache } = makeVerifier({ lookup: async () => { calls++; return rec(); } });
  const v = await verifier.verify('p518 0005 5555', 'Sunrise Realty');
  assert.equal(v.status, 'verified');
  assert.equal(v.via, 'live');
  assert.equal(calls, 1);
  assert.ok(cache.get('P51800055555'));

  // second call answers from cache without touching the portal
  const v2 = await verifier.verify('P51800055555', 'Sunrise Realty');
  assert.equal(v2.via, 'cache');
  assert.equal(calls, 1);
});

test('promoter mismatch is flagged with the registered name', async () => {
  const { verifier } = makeVerifier({ lookup: async () => rec() });
  const v = await verifier.verify('P51800055555', 'Someone Else Constructions');
  assert.equal(v.status, 'mismatch');
  assert.match(v.reason!, /Sunrise Realty LLP/);
});

test('expired registration is a mismatch even with the right promoter', async () => {
  const { verifier } = makeVerifier({ lookup: async () => rec({ status: 'expired' }) });
  const v = await verifier.verify('P51800055555', 'Sunrise Realty');
  assert.equal(v.status, 'mismatch');
  assert.match(v.reason!, /expired/);
});

test('portal answered but number unknown → manual review queue', async () => {
  const { verifier } = makeVerifier({ lookup: async () => null });
  const v = await verifier.verify('P51800099999', 'Ghost Builders');
  assert.equal(v.status, 'manual_review');
  assert.equal(verifier.reviewQueue.length, 1);
  assert.equal(verifier.reviewQueue[0].id, 'P51800099999');
});

test('portal down → manual review, but stale cache still answers when present', async () => {
  const down = async () => { throw new Error('ECONNREFUSED'); };
  // no cache → review
  const a = makeVerifier({ lookup: down });
  const v1 = await a.verifier.verify('P51800055555', 'Sunrise Realty');
  assert.equal(v1.status, 'manual_review');
  assert.match(v1.reason!, /unreachable/);

  // stale cache (fetchedAt far in the past, non-seed) → served anyway
  const b = makeVerifier({ lookup: down }, [rec({ fetchedAt: 1 })]);
  const v2 = await b.verifier.verify('P51800055555', 'Sunrise Realty');
  assert.equal(v2.status, 'verified');
  assert.equal(v2.via, 'cache');
});

test('state without a provider degrades to manual review', async () => {
  const { verifier } = makeVerifier({ state: 'Maharashtra', lookup: async () => rec() });
  const v = await verifier.verify('UPRERAPRJ446906', 'Lucknow Estates');
  assert.equal(v.status, 'manual_review');
  assert.match(v.reason!, /Uttar Pradesh/);
});

test('garbage input is rejected before any lookup', async () => {
  const { verifier } = makeVerifier({ lookup: async () => { throw new Error('must not be called'); } });
  const v = await verifier.verify('abc', 'X');
  assert.equal(v.status, 'invalid_format');
});
