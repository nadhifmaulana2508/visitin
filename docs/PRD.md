# Visitin V2 PRD
## Objective
Operational PWA for credit and remedial officers. Credit acquisition: Prospek → Follow Up → RAC → Pipeline → Closing. New products: Agro, Makaryo, Mikro only. Existing portfolio products remain visible within authorized scope. Funding: prospect → follow up → verified closing, for savings and deposits.
## Modules
Personal dashboard, tasks, prospects, repeat follow-ups, dynamic product RAC, pipeline, verified closing, assigned portfolios, customer visits, post-realization monitoring, payment commitments, history, reminders and notifications. Management reporting, delegation creation and mapping belong to the external management system. Documentation, credit survey, analysis, committee and credit decisions belong to the external credit system. Actual realization belongs to the banking system.
## Acceptance
Persist all operations in MySQL; role-scoped access; end-to-end mock workflows; no inert controls; mobile PWA; installable PWA; no sensitive cache. Official rules and real integration contracts remain pending.

## Mobile PWA scope (2026-12-08)
Visitin is a phone-first installable PWA, not a desktop dashboard. This supersedes any earlier desktop layout requirements. Use a single mobile app shell, compact app bar, bottom navigation, safe-area insets, mobile list rows, full-screen detail/forms and bottom sheets for filters/actions. No desktop sidebar or desktop-specific dashboard/table layouts. On wider screens retain the same mobile shell centered with a proposed max width of 480px. Use actual shadcn/ui primitives with Vercel-inspired tokens, light/dark/system, minimum 44px touch targets, keyboard-safe forms, standalone manifest and online-first service worker caching static assets only. Test Android/iOS installation and mobile viewport behavior; do not claim installation support until verified.


## Conditional RAC revision (2026-12-08; supersedes conflicting earlier scope)
Credit acquisition uses at least one recorded follow-up, then requested amount and product selection, conditional RAC, pipeline and closing. Product catalog is configurable; RAC eligibility is a subset, not a restriction on all credit products. Exact business configuration is supplied privately.
