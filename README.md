# LaunchNest 🏠

**Verified Homes. Direct Booking.** — a RERA-verified new-launch real estate marketplace for India. Buyers discover and book flats directly from builders (0% brokerage); builders list projects that are automatically checked against the official RERA registry.

Born as a [Claude Design](https://claude.ai/design) prototype (`project/LaunchNest.dc.html`), implemented twice as a real app, plus a production-shaped verification backend.

## What's in this repo

| Directory | What it is | Stack |
|---|---|---|
| `app/` | Mobile app, 17 screens + builder upload flow | React Native · Expo SDK 57 · TypeScript · expo-router |
| `flutter_app/` | Full rebuild with 6 extra feature screens (24 total) | Flutter 3.44 · Dart |
| `server/` | RERA verification service: registry cache → live MahaRERA scraper → manual-review queue | Node · TypeScript · Express · Cheerio |
| `project/` | Original design prototype + screenshots | HTML/CSS/JS |
| `chats/` | Design-session transcripts (the intent behind the pixels) | — |

## Quick start

**React Native app** (needs Node 20+, Expo Go on your phone):
```bash
cd app && npm install && npx expo start
```

**Flutter app** (needs Flutter SDK; installs a real APK, no Expo Go required):
```bash
cd flutter_app && flutter pub get && flutter run
```
Both apps have a floating grid button that jumps to every screen.

**RERA verification service:**
```bash
cd server && npm install && npm test && npm start
curl "localhost:4000/api/rera/verify?id=P51800012345&promoter=Auric+Developers"
```
See `server/README.md` for the scrape/ingest architecture and the one-time live-selector check.

## Screens

Splash · Onboarding ×3 · Login (OTP/Google/Builder) · Home · Explore (grid + map) · Compare · Site-Visit Scheduler · Profile · Property Detail · Interactive Unit Grid · 5-step Booking · Loan Eligibility · Notifications · Construction Timeline · Builder Dashboard · Admin Dashboard · Upload Project (with live RERA check)

Flutter-only additions: EMI vs Rent calculator · Area Price Insights · Escrow Tracker · Documents Vault · Chat with Builder Rep · Refer & Earn

## RERA verification, in one paragraph

There is no official public RERA API. The service detects the state from the registration-number format (MahaRERA, K-RERA, UP-RERA, +6 more), answers from a registry cache bulk-ingested from the portals' published lists (primary path), falls back to a polite live scrape of the public project search, cross-checks the registered promoter against the submitting builder, and queues anything unresolvable for admin manual review — so a government portal being down never blocks a listing, it just defers the badge.

## Design system

Newsreader (serif display) + Manrope (sans) · deep blue `#0A4DFF` · emerald `#00B67A` · ink `#0b0f17` · gradient placeholder imagery · ₹ lakh/crore formatting throughout.
