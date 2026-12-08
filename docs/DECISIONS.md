# Decisions
Confirmed: three new credit products Agro, Makaryo, Mikro; five-stage credit lifecycle; funding without RAC; operational PWA; shadcn/Vercel UI; external management owns delegation/mapping; external credit system owns analysis and decisions. Proposed: Laravel/React/MySQL, mock-first development, role-scoped workspace. Pending: official RAC thresholds and deviation, product codes, actual API contracts, monitoring cadence, photo/location policy, retention, rejection/cancellation authority. Do not invent official rules.

## Mobile PWA scope (2026-12-08)
Visitin is a phone-first installable PWA, not a desktop dashboard. This supersedes any earlier desktop layout requirements. Use a single mobile app shell, compact app bar, bottom navigation, safe-area insets, mobile list rows, full-screen detail/forms and bottom sheets for filters/actions. No desktop sidebar or desktop-specific dashboard/table layouts. On wider screens retain the same mobile shell centered with a proposed max width of 480px. Use actual shadcn/ui primitives with Vercel-inspired tokens, light/dark/system, minimum 44px touch targets, keyboard-safe forms, standalone manifest and online-first service worker caching static assets only. Test Android/iOS installation and mobile viewport behavior; do not claim installation support until verified.


## Conditional RAC revision (2026-12-08; supersedes conflicting earlier scope)
Superseding product restriction: configurable catalog may include non-RAC products; RAC is conditional on product and amount. Three configured tiers; exact thresholds and product mapping supplied privately. Pending: actual questions, scoring, deviation handling, product codes and eligibility version transition. Do not treat demo policy as official.
