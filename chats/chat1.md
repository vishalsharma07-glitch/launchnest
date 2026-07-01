# LaunchNest Real Estate App

_Started 2026-06-25 11:24 UTC_

---

## User

Design a premium modern mobile app UI/UX for an Indian real estate marketplace called “LaunchNest”.

Concept:
A RERA-verified real estate platform where builders launch upcoming and ongoing projects, and users can discover, compare, schedule visits, and book flats directly through the app.

Design style:

* Minimal luxury aesthetic
* Glassmorphism + soft shadows
* Clean white background with dark text
* Accent color: deep blue (#0A4DFF) and emerald green (#00B67A)
* Premium fintech-like UI
* Modern rounded cards
* Smooth micro interactions
* Large property images
* Elegant typography
* Similar quality to Airbnb + CRED + Housing.com

Target audience:

* Home buyers
* Investors
* First-time buyers
* Builders

Create these screens:

1. Splash Screen

* Animated logo
* “Verified Homes. Direct Booking.”

2. Onboarding Screens (3)
   Screen 1:
   Find RERA approved projects
   Screen 2:
   Book directly from builders
   Screen 3:
   Track construction and paperwork

3. Login / Signup

* OTP login
* Google login
* Builder login option

4. Home Screen
   Sections:

* Search bar
* Location selector
* New launches carousel
* Trending projects
* Ready to move
* Under construction
* Investment hotspots
* Builder verified badge
* Featured offers

Bottom nav:
Home / Explore / Compare / Visits / Profile

5. Explore Screen
   Filters:

* Budget
* Location
* BHK
* Possession date
* Builder
* RERA approved
* Amenities
  Map toggle
  Property grid layout

6. Property Detail Screen
   Sections:

* Fullscreen image carousel
* Project overview
* Starting price
* Floor plans
* Unit availability
* Builder details
* Amenities
* Location map
* Construction progress tracker
* Download brochure
* RERA certificate preview
* EMI calculator
  Sticky CTA:
  Book Site Visit / Reserve Flat

7. Unit Selection Screen
   Interactive floor plan
   Available / booked / reserved units
   Price breakdown
   Token booking CTA

8. Booking Flow Screen
   Step-by-step:
   Select unit
   KYC verification
   Upload documents
   Token payment
   Booking confirmation

9. Site Visit Scheduler
   Calendar picker
   Time slots
   Builder representative details

10. Compare Projects Screen
    Side-by-side comparison
    Price
    Amenities
    Possession
    ROI
    Builder rating

11. Builder Dashboard
    Builder analytics
    Lead management
    Project upload
    Inventory management
    Sold units
    Booking insights
    Customer chats

12. Construction Updates Screen
    Timeline based
    Photos
    Videos
    Milestones
    Completion %

13. Profile Screen
    Saved projects
    Booked properties
    Visit history
    Documents
    Loan status

14. Loan Eligibility Screen
    Income input
    EMI estimation
    Bank offers
    Eligibility meter

15. Notifications Screen
    Price drops
    Construction updates
    New launch alerts
    Booking reminders

16. Admin Dashboard (mobile preview)
    Approve builders
    Verify RERA docs
    Manage commissions
    Disputes

Important UX:

* Trust-focused design
* Verified badges everywhere
* Transparent pricing
* Fast booking journey
* High conversion optimized
* Strong builder credibility indicators

Generate:

* Full mobile app UI
* Consistent component system
* Design system with colors, buttons, cards, badges
* Clean Indian market focused UX
* Premium investor-focused aesthetic

## Assistant

This is a substantial, well-specified brief — 16 screens with clear art direction. Before I build, a few focused decisions that will shape everything:

_[tool: questions_v2]_

## User

Questions answered:
- presentation: Interactive prototype — fewer hero screens, but tappable/navigable like a real app
- typography: Editorial contrast (a serif for headings + clean sans for body) — luxury, Airbnb-ish
- depth: Prominent — visible blur, layered translucent cards throughout (more showy)
- imagery: Use tasteful CSS gradient/abstract fills so it looks finished now
- priority: Builder Dashboard, Admin Dashboard, Construction Updates, Unit Selection + Booking flow, Loan Eligibility, Home, Property Detail, All equally

## Assistant

Got it — interactive prototype, editorial-luxury type, showy glass, gradient fills. Let me pull the prototype recipe and set up.

_[tool: read_skill_prompt]_

This is a big, well-specified build. Let me lay out the plan and start.

_[tool: update_todos]_

_[tool: update_todos]_

_[tool: set_project_title]_

Now the core build — logic class with full data model, then the shell, splash, onboarding, and login.

_[tool: dc_write]_

_[tool: show_html]_

_[tool: show_html]_

Shell works — it auto-advanced to the (still empty) onboarding screen. Let me wire onboarding data into renderVals, then build onboarding + login markup.

_[tool: dc_js_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_js_str_replace]_

## Assistant

_[tool: update_todos]_

## Assistant

_[tool: dc_html_str_replace]_

## Assistant

## User

Complete it now

## Assistant

_[tool: dc_js_str_replace]_

_[tool: show_html]_

Let me spot-check onboarding and login render correctly before moving on.

_[tool: eval_js]_

_[tool: show_html]_

Splash renders (caught mid-animation). Now the big one — Home, inserted at the `<!--SCR-->` marker.

_[tool: dc_html_str_replace]_

Now the renderVals additions for Home (card heart fields, progPct, city sheet).

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Let me check Home renders properly.

_[tool: eval_js]_

_[tool: show_html]_

Page reloads to splash each time. Let me temporarily start on `home` to verify it.

_[tool: dc_js_str_replace]_

_[tool: show_html]_

Home is blank — likely a render error. Let me check logs.

_[tool: get_webview_logs]_

_[tool: eval_js]_

Content is there (322 els) — the html-to-image screenshot just didn't paint gradients. Let me do a real pixel capture.

_[tool: save_screenshot]_

_[tool: save_screenshot]_

_[tool: eval_js]_

DOM is laid out and visible, yet both captures show white. Let me check the user's actual view.

_[tool: screenshot_user_view]_

Home looks great — my agent iframe just wasn't painting; the user view confirms it renders premium. I'll rely on user-view checks. Building Explore next.

_[tool: dc_js_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: update_todos]_

Now Property Detail — the most important screen. Adding renderVals helpers then markup.

_[tool: dc_js_str_replace]_

_[tool: dc_html_str_replace]_

Now the detail tab/thumb renderVals:

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Let me spot-check detail via the user view by navigating there.

_[tool: eval_js_user_view]_

_[tool: dc_js_str_replace]_

_[tool: show_html]_

_[tool: screenshot_user_view]_

_[tool: eval_js_user_view]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

_[tool: show_to_user]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Property Detail looks premium — serif title, RERA badge, thumb strip, rating, status chips all rendering. Continuing with Unit Selection + Booking flow.

_[tool: dc_html_str_replace]_

Now the unit/booking renderVals. Let me update the unit cell rendering and add booking computed fields.

_[tool: dc_js_str_replace]_

## Assistant

## Assistant

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: show_to_user]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Unit grid is excellent. Let me verify the booking flow renders, then continue building.

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: eval_js_user_view]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Booking stepper and confirm screen look great. Now Visit Scheduler + Compare.

_[tool: dc_html_str_replace]_

Now renderVals for visits + compare:

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: update_todos]_

Now the dark-themed Builder Dashboard, Construction Updates, and Admin Dashboard.

_[tool: str_replace_edit]_

_[tool: dc_html_str_replace]_

Adding chart bars and milestone ring fields:

_[tool: str_replace_edit]_

_[tool: update_todos]_

Last three screens — Profile, Loan Eligibility, Notifications.

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: dc_html_str_replace]_

Now wire up profile menu/notif derived fields:

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

Now reset to splash and do a full visual sweep of all screens.

_[tool: str_replace_edit]_

_[tool: update_todos]_

_[tool: show_to_user]_

_[tool: sleep]_

Let me sweep through key screens via the user view by setting state and screenshotting.

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Builder Dashboard looks excellent. Let me drive a proper sweep through the launcher menu.

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Builder Dashboard looks strong, but the header name wraps and overlaps the badge. Let me fix that.

_[tool: dc_html_str_replace]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

The header is fixed now. Let me find the launcher with a looser selector to continue the sweep.

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

The launcher menu works beautifully. Let me sweep the remaining key screens quickly.

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Looks great. The carousel "RERA Verified Project" badge wraps — let me fix it to nowrap.

_[tool: dc_html_str_replace]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Loan screen works. The eligibility meter reads harshly "Fair" — let me rescale it so realistic incomes land better.

_[tool: str_replace_edit]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Construction Updates is excellent. Let me check Compare and Admin, then finalize.

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: eval_js_user_view]_

_[tool: sleep]_

_[tool: screenshot_user_view]_

Everything renders beautifully and consistently. All 16 screens are built with the editorial-luxury type, glassmorphism, deep-blue/emerald system, and working interactions. Running final verification.

_[tool: ready_for_verification]_

_[tool: update_todos]_

**LaunchNest** is built — a fully interactive 16-screen mobile prototype in one file.

**How to navigate:** tap through naturally (splash auto-advances → onboarding → login → home), use the bottom nav (Home / Explore / Compare / Visits / Profile), or hit the **grid button** (bottom-right) to jump to any of the 16 screens.

**What's working end-to-end:**
- **Booking journey** — Property detail → interactive floor-grid unit picker (available/reserved/booked) → 5-step stepper (confirm → KYC → docs → token payment → animated confirmation)
- **Loan eligibility** — live income slider + tenure chips drive the gauge meter, eligible amount, and bank EMI offers
- **Live data** — city selector filters home listings, save/heart persists across cards, explore filters + map toggle, compare auto-highlights the higher-ROI project
- **Dark dashboards** — Builder (KPIs, bookings chart, inventory bars, leads) and Admin (approvals, RERA verify, commissions, disputes)

**Design system:** editorial serif (Newsreader) headings + Manrope body, deep-blue `#0A4DFF` / emerald `#00B67A` accents, frosted-glass nav and overlays, RERA-verified trust badges throughout, and ₹ lakh/crore Indian formatting.

A background check is running; I'll flag anything it surfaces. Two things to note: property images are CSS gradient fills (ready to swap for real photos), and this is a front-end prototype — flows are simulated, not wired to a backend.

## User

Save as standalone HTML: LaunchNest.dc.html

## Assistant

No code-referenced assets here — all imagery is CSS gradients and fonts load via `<link>` (the bundler handles both). I just need to add the splash thumbnail, then bundle.

_[tool: grep]_

_[tool: dc_html_str_replace]_

_[tool: super_inline_html]_

All assets bundled cleanly (989KB, no misses). Let me verify it works offline.

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

Clean load, no errors. Delivering the standalone file.

_[tool: present_fs_item_for_download]_

Done — **LaunchNest.html** is a single 989KB self-contained file with fonts and all assets inlined. It works fully offline (double-click to open in any browser), with a LaunchNest splash while it unpacks. All 16 screens and interactions are intact.

