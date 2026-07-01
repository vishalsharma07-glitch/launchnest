# Fix book widget placement

_Started 2026-06-26 04:33 UTC_

---

## User

fix book directly from builders screen, the widget goes in right

## Assistant

_[tool: grep]_

_[tool: read_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: read_file]_

Let me see it rendered on the ob1 screen.

_[tool: show_html]_

I'm fixing a bug, so let me inspect directly.

_[tool: show_html]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

_[tool: eval_js]_

We're on ob1. Let me screenshot the whole device viewport region.

_[tool: save_screenshot]_

_[tool: eval_js]_

_[tool: grep]_

Found it: the ob1 card centers with `translateX(-50%)`, but the `floaty` keyframe resets `transform`, so the card loses centering and overflows ~42px off the right edge. Fixing by centering via margin instead.

_[tool: str_replace_edit]_

_[tool: eval_js]_

Preview needs reload + re-navigation to ob1.

_[tool: show_html]_

_[tool: eval_js]_

_[tool: eval_js]_

Now centered — 72px gap on both sides, no overflow.

Fixed. The "Book directly from builders" card was centered with `translateX(-50%)`, but its floating animation resets `transform` mid-cycle, dropping the centering and pushing it off the right edge. Switched to margin-based centering so it stays put while it floats.

## User

Add more detailed designs and builder section worming

## Assistant

_[tool: read_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

Now the matching data in the logic class.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: ready_for_verification]_

Builder dashboard is now more detailed with sharper wording:

- Header: "RERA-registered · Selling on LaunchNest since 2021"
- New escrow payout card (₹4.2 Cr releasing, dispute status)
- Quick actions reworded: Manage inventory / Run an offer / Visit slots
- Inventory rows now show avg ticket price + sales pace ("Selling fast · 6/wk", "Slow · consider offer")
- New lead-pipeline funnel (Enquiries → Visits → Negotiating → Booked)
- Leads section renamed "Needs a reply" with urgency context per lead ("waiting 2h", "visits Sat 11 am")

To see it: tap "Continue as builder" from the login screen.

