# Test report

## V00 blueprint review (2026-12-08)
- Not run: documentation review only; no application implementation existed at the start of this task.

Required as implementation lands: role isolation, prospect creation, repeated follow-up, RAC pass/fail, unique pipeline, verified and duplicate closing, funding, delegation, portfolio scope, visit upload/location, commitments, reminders, API export, mobile themes, PWA, lint/typecheck/build and backend tests. Record actual commands and results.

## Mobile PWA scope (2026-12-08)
Visitin is a phone-first installable PWA, not a desktop dashboard. This supersedes any earlier desktop layout requirements. Use a single mobile app shell, compact app bar, bottom navigation, safe-area insets, mobile list rows, full-screen detail/forms and bottom sheets for filters/actions. No desktop sidebar or desktop-specific dashboard/table layouts. On wider screens retain the same mobile shell centered with a proposed max width of 480px. Use actual shadcn/ui primitives with Vercel-inspired tokens, light/dark/system, minimum 44px touch targets, keyboard-safe forms, standalone manifest and online-first service worker caching static assets only. Test Android/iOS installation and mobile viewport behavior; do not claim installation support until verified.

## BE V01 backend foundation (2026-12-08)
- `composer test`: passed, 3 tests and 4 assertions (SQLite in-memory).
- `vendor/bin/pint --test`: passed.
- `composer validate --no-check-publish`: passed; warning remains because no project license has been selected.
- Laravel migrations: passed against local MariaDB 10.11.16 using the PDO MySQL driver. This does not replace an actual MySQL 8.4 run.
- `Redocly lint contracts/auth-v1.yaml`: passed with one recommendation warning because the project license is unspecified.
- Backend CI workflow is configured with MySQL 8.4, but GitHub Actions was not run from this environment.

## FE V01 automated checks (2026-12-08)
- `npm.cmd test -- --reporter=dot` — passed, 1 test file and 6 tests.
- `npm.cmd run lint` — passed.
- `npm.cmd run typecheck` — passed (`tsc -b`).
- `npm.cmd run build` — passed; Vite production bundle created.
- Manual visual QA — not run: computer use of Google Chrome was not approved, and the in-app browser host was unavailable. Viewport, visual theme, and keyboard screenshots remain outstanding.
- PWA install and service-worker checks — not run; assigned to FE V11.

## FE V02 authentication and role navigation (2026-12-08)
- `npm.cmd test -- --reporter=dot` — passed, 2 test files and 17 tests. Coverage includes synthetic login, the three role menus, protected and unauthorized routes, profile/logout, expired/error states, Auth v1 HTTP request behavior, and retained V01 interactions.
- `npm.cmd run lint` — passed.
- `npm.cmd run typecheck` — passed (`tsc -b`).
- `npm.cmd run build` — passed; Vite production bundle created.
- `npm.cmd run format` — passed; Prettier reported all TypeScript files formatted.
- Real BE integration — not run because Auth v1 endpoints are not ready. Mock adapter tests do not count as API integration evidence; V02 remains open.
- Manual viewport/theme/keyboard QA — not run for this task. FE V01 remains `PENDING_VISUAL_QA`; no visual QA claim is made.
