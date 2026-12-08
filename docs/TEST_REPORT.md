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
- Backend CI passed at commit `da88693` against MySQL 8.4: environment setup, Composer install/validation, MySQL migrations, backend tests, and Pint. [GitHub Actions run](https://github.com/nadhifmaulana2508/visitin/actions/runs/48005805280).

## FE V01 automated checks (2026-12-08)
- `npm.cmd test -- --reporter=dot` — passed, 1 test file and 6 tests.
- `npm.cmd run lint` — passed.
- `npm.cmd run typecheck` — passed (`tsc -b`).
- `npm.cmd run build` — passed; Vite production bundle created.
- Manual visual QA — not run: computer use of Google Chrome was not approved, and the in-app browser host was unavailable. Viewport, visual theme, and keyboard screenshots remain outstanding.
- PWA install and service-worker checks — not run; assigned to FE V11.

## BE V02 auth and authorization (2026-12-08)
- `composer test` — passed: 18 tests, 95 assertions. Covers the auth response shape, validation, local/testing gate, stateful session login/me/logout, unauthenticated and roleless authorization, error envelopes, credentialed CORS, login throttling, RBAC boundaries, role/permission middleware, active assignment middleware, synthetic branch mapping, and active/expired/future assignment scope.
- `vendor/bin/pint --test` — passed.
- `composer validate --no-check-publish` — passed; existing warning: project license has not been selected.
- `php artisan migrate --force` with `DB_CONNECTION=mysql` and isolated `DB_DATABASE=visitin_v01_test` — passed on local MariaDB 10.11.16. The migration completed for role/permission, synthetic identity, user assignment, and branch master tables.
- `npx.cmd --yes @redocly/cli lint contracts/auth-v1.yaml` — valid; warnings are the unselected project license and Redocly's generic recommendation that the vendor CSRF-cookie operation list a 4xx response.
- CSRF cookie endpoint returned 204, set `XSRF-TOKEN`, and returned the approved credentialed CORS headers in a feature test. The Laravel feature suite disables CSRF verification, so invalid-token `419` is covered by the separate real HTTP smoke check below, not by that suite.
- Backend CI also passed on MySQL 8.4 at commit `da88693`; see [GitHub Actions run](https://github.com/nadhifmaulana2508/visitin/actions/runs/48005805280). FE browser integration of v1.0.2 remains pending; V02 shared backlog is not marked complete.

## BE V02 real HTTP CSRF regression (2026-12-08)
- Repeatable command, from `backend/`: `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\csrf-http-regression.ps1` - passed. It creates a unique temporary SQLite database, runs migrations and synthetic seeders, starts a local PHP HTTP server with `APP_ENV=local`, requests the CSRF cookie, then sends invalid-token and valid-token login requests through the same cookie jar. CSRF middleware remains active.
- Result: invalid `POST /api/v1/auth/dummy-login` returned `419`; valid CSRF login returned `200` for synthetic AO Kredit; authenticated `GET /api/v1/auth/me` returned `200` for the same user. The script stops its local server and removes its own temporary data on success.
- Backend checks on this revision: `composer test` - 18 tests / 95 assertions passed; `vendor/bin/pint --test` - passed; `composer validate --no-check-publish` - passed with the existing missing-license warning.
- Boundaries: this is a local PHP built-in server over HTTP and isolated SQLite fixtures, not browser E2E, MySQL, or production proxy verification. The script requires PowerShell and PHP CLI; if Laravel's `bootstrap/cache/config.php` exists, clear the config cache manually before running. No real credentials, customer data, or external endpoints are used.
