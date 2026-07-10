# LaunchNest RERA Verification Service

Automatic RERA registration verification: **registry cache → live portal scraper → manual-review queue**. Nothing user-facing ever hard-fails because a government portal is down.

```
builder submits RERA no.
        │
        ▼
 format sanity ──✗──▶ invalid_format
        │
        ▼
 registry cache ──hit+fresh──▶ verdict (verified / mismatch)
        │ miss or stale
        ▼
 live portal scrape ──found──▶ cache + verdict
        │ portal down / unknown no. / no provider for state
        ▼
 manual-review queue  (Admin Dashboard "RERA to verify")
```

## Run

```bash
cd server
npm install
npm test         # 12 tests: parser fixtures + full pipeline
npm start        # http://localhost:4000
```

## API

| Endpoint | What it does |
|---|---|
| `GET /api/rera/verify?id=P51800012345&promoter=Auric+Developers` | Verify — returns the same `ReraVerdict` shape the mobile apps use (`verified` / `mismatch` / `manual_review` / `invalid_format`), plus `via: cache\|live\|none` |
| `GET /api/rera/review-queue` | Pending manual reviews |
| `POST /api/rera/manual-record` | Admin resolves a review by inserting a confirmed record |
| `GET /health` | Record count + queue length |

Try it: `P51800047761` + `Auric Developers` → `verified` (seed). Any unseeded valid-format number triggers a live MahaRERA lookup.

## Data paths, in order of preference

1. **Bulk ingestion (primary)** — MahaRERA publishes downloadable lists of registered projects. `npm run ingest:maharera -- list.csv` (or set `MAHARERA_LIST_URL`) upserts them into the registry; verification becomes a pure cache hit. Run it on a weekly cron.
2. **Live scraper (fallback)** — `src/providers/maharera.ts` hits the public project search for numbers not in the cache. Polite by construction: single-lane queue, ≥3 s between requests, honest User-Agent, 1 retry, 20 s timeout. RERA data is public by law; this uses it for its intended purpose.
3. **Manual review (last resort)** — anything unresolvable is queued for a human. States without a provider yet (everything except Maharashtra) land here automatically, so the product works nationwide from day one.

Cache TTL is 7 days (RERA records change slowly); seed/manual records don't auto-expire.

## ⚠️ One-time step on first real run

This service was built in a sandbox where state portals are unreachable, so the **parser is verified against recorded-shape fixtures** (`test/fixtures/`), not the live site. The parsing is deliberately label-driven ("Promoter :", "Valid Till :", table cells) to survive cosmetic redesigns, but on first run from your machine:

1. `curl "localhost:4000/api/rera/verify?id=<a real MahaRERA no.>&promoter=<its promoter>"`
2. If it comes back `manual_review` with a parse/portal reason, open the portal's search page in a browser, check the current URL pattern, and set `MAHARERA_SEARCH_URL` (use `{regno}` as the placeholder) — or adjust `parseMahareraSearch` selectors to match, running `npm test` as the safety net.
3. If the portal gates search behind a captcha, prefer path 1 (bulk lists) — that's why it's the primary.

## Adding a state

Implement `ReraProvider` (`src/providers/types.ts`), register it in `src/providers/index.ts`. ~60 lines per portal. Until then that state's numbers queue for manual review — degraded, never broken.

## Wiring the apps

Replace the mock `verifyRera` body in `app/src/services/rera.ts` (RN) or `flutter_app/lib/data.dart` (Flutter) with a fetch to `/api/rera/verify` — the verdict JSON is contract-identical, no screen changes needed.

## Production swap-outs

- `RegistryCache` (JSON file) → Postgres table `rera_registrations`; interface stays.
- Review queue (in-memory) → DB table feeding the Admin Dashboard.
- Add a re-check cron for records nearing `validTill` so verified badges can lapse.
