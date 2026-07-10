import express from 'express';
import { RegistryCache } from './cache.js';
import { Verifier } from './verify.js';
import { buildProviders } from './providers/index.js';
import { SEED_RECORDS } from './seed.js';

const PORT = Number(process.env.PORT ?? 4000);
const CACHE_FILE = process.env.RERA_CACHE_FILE ?? new URL('../data/registry.json', import.meta.url).pathname;

const cache = new RegistryCache(CACHE_FILE);
if (cache.size() === 0 && process.env.RERA_NO_SEED !== '1') cache.upsertMany(SEED_RECORDS);

const verifier = new Verifier(cache, buildProviders());
const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, records: cache.size(), reviewQueue: verifier.reviewQueue.length });
});

/**
 * GET /api/rera/verify?id=P51800012345&promoter=Auric%20Developers
 * → ReraVerdict (same shape the mobile apps' mock service returns)
 */
app.get('/api/rera/verify', async (req, res) => {
  const id = String(req.query.id ?? '');
  const promoter = String(req.query.promoter ?? '');
  if (!id || !promoter) {
    res.status(400).json({ error: 'query params `id` and `promoter` are required' });
    return;
  }
  try {
    const verdict = await verifier.verify(id, promoter);
    res.json(verdict);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

/** Admin: pending manual reviews (feeds the Admin Dashboard queue). */
app.get('/api/rera/review-queue', (_req, res) => {
  res.json(verifier.reviewQueue);
});

/** Admin: resolve a review by inserting a manually confirmed record. */
app.post('/api/rera/manual-record', (req, res) => {
  const { id, projectName, promoter, state, district = '', validTill = '', status = 'registered' } = req.body ?? {};
  if (!id || !projectName || !promoter || !state) {
    res.status(400).json({ error: 'id, projectName, promoter, state are required' });
    return;
  }
  cache.upsert({ id, projectName, promoter, state, district, validTill, status, source: 'manual', fetchedAt: Date.now() });
  const i = verifier.reviewQueue.findIndex((r) => r.id === String(id).toUpperCase());
  if (i >= 0) verifier.reviewQueue.splice(i, 1);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`LaunchNest RERA service on :${PORT} · ${cache.size()} records cached`);
});
