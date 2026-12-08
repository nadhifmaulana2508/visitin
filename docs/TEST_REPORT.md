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

## BE V02 auth and authorization (2026-12-08)
- `composer test` — passed: 18 tests, 95 assertions. Covers the auth response shape, validation, local/testing gate, stateful session login/me/logout, unauthenticated and roleless authorization, error envelopes, credentialed CORS, login throttling, RBAC boundaries, and active/expired/future assignment scope.
- `vendor/bin/pint --test` — passed.
- `composer validate --no-check-publish` — passed; existing warning: project license has not been selected.
- `php artisan migrate --force` with `DB_CONNECTION=mysql` and isolated `DB_DATABASE=visitin_v01_test` — passed on local MariaDB 10.11.16. The migration completed for role/permission, synthetic identity, and user assignment tables. This does not replace a MySQL 8.4 run.
- `npx.cmd --yes @redocly/cli lint contracts/auth-v1.yaml` — valid; warnings are the unselected project license and Redocly's generic recommendation that the vendor CSRF-cookie operation list a 4xx response.
- CSRF cookie endpoint returned 204, set `XSRF-TOKEN`, and returned the approved credentialed CORS headers in a feature test. Invalid token/419 behavior was not exercised because Laravel disables CSRF verification during tests.
- MySQL 8.4 CI passed at backend commit `da88693`. FE live API smoke against BE commit `c895b89` is recorded below.

## FE V03 contract draft (2026-12-08)
- `npx.cmd --yes @redocly/cli lint contracts/prospects-v1.yaml` — valid; one warning remains because the repository has no selected project license.
- Agent BE re-review confirms the draft is still `proposed`; product-owner decisions remain before approval. No FE V03 UI/API implementation tests have run because implementation is held until the approved contract is recorded.

## FE V02 Auth v1.0.2 API integration (2026-12-08)
- `npm.cmd test -- --reporter=dot` — passed, 2 files and 20 tests. Includes generic `/auth/me` string IDs, API session restoration after refresh, unauthorized route/session states, and all three role navigation cases.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`, and `npm.cmd run format` — passed.
- Live HTTP smoke against the running Laravel app — passed: three synthetic logins (`200`), repeated `/auth/me` with the same session cookie, logout then `/me` `401`, unauthenticated `/me` `401`, invalid CSRF `419`, and roleless `/me` `403`.
- Backend `composer test` passed (18 tests/95 assertions), `vendor/bin/pint --test` passed, and `composer validate --no-check-publish` passed with the repository-license warning.
- Runtime used a temporary isolated SQLite database because the backend worktree's local `.env` selects SQLite; no existing database or application data was changed. This is distinct from the backend's recorded MySQL 8.4 CI result.
- Administrator's no-customer-scope assertion passed in `AuthApiTest::test_permissions_follow_role_boundaries_and_admin_has_no_customer_scope()`.
- Browser E2E and manual visual QA were not run: the browser access host was unavailable and automatic review rejected Chrome access. V01 remains `PENDING_VISUAL_QA`; no visual QA claim is made.
