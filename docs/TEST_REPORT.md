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

## FE V02 initial implementation checks (2026-12-08)
- `npm.cmd test -- --reporter=dot` — passed, 2 test files and 17 tests. Coverage includes synthetic login, the three role menus, protected and unauthorized routes, profile/logout, expired/error states, Auth v1 HTTP request behavior, and retained V01 interactions.
- `npm.cmd run lint` — passed.
- `npm.cmd run typecheck` — passed (`tsc -b`).
- `npm.cmd run build` — passed; Vite production bundle created.
- `npm.cmd run format` — passed; Prettier reported all TypeScript files formatted.
- Real BE integration at initial implementation — not run because Auth v1 endpoints were not ready at that time. The live integration follow-up is recorded below.
- Manual viewport/theme/keyboard QA — not run for this task. FE V01 remains `PENDING_VISUAL_QA`; no visual QA claim is made.

### V02 live API integration update (2026-12-08)
- FE contract synchronized to approved Auth v1.0.2 from BE commit `c895b89`; API origin and CSRF URL match `tasks/HANDOFF.md`.
- `npm.cmd test -- --reporter=dot` — passed, 2 files and 20 tests, including generic `/auth/me` string IDs, API session restoration after refresh, and the 403 unauthorized-session UI state.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`, and `npm.cmd run format` — passed.
- `composer test` — passed, 18 backend tests and 95 assertions. `vendor/bin/pint --test` passed. `composer validate --no-check-publish` passed with the existing warning that no license is specified.
- Live HTTP smoke against the running Laravel app — passed for AO Kredit, AO Remedial, and Administrator: dummy-user list, CSRF cookie, login `200`, repeated `/auth/me` reads with the same cookie, logout followed by `401`, unauthenticated `/auth/me` `401`, invalid CSRF `419`, and authenticated roleless `/auth/me` `403`.
- Runtime used an isolated temporary SQLite database because the backend worktree's local `.env` selects SQLite. No existing database or application data was changed. The BE's recorded MySQL 8.4 CI result remains separate evidence.
- Administrator least privilege — passed in `AuthApiTest::test_permissions_follow_role_boundaries_and_admin_has_no_customer_scope()`: no prospects or portfolio customer permissions and no branch assignment. FE role navigation and route guards passed the existing automated UI tests.
- Browser E2E and manual visual QA — not run. The browser access host reported unavailable, and automatic review rejected access to the open Google Chrome window. FE V01 remains `PENDING_VISUAL_QA`; V02 API integration is verified, with no visual QA claim.

### Browser QA attempt and FE check rerun (2026-12-08; branch `codex/fe-v02-auth-role-nav`, commit `895cc95`)
- Browser provider inventory returned no browser and `The browser access host is unavailable`; creating an in-app browser tab for `http://localhost:5173` failed with the same blocker.
- Server probes passed: FE `GET http://localhost:5173/` returned `200`; BE dummy-user endpoint returned `200` with three synthetic users. These are availability checks, not browser-flow evidence.
- Role login, `/auth/me` refresh, role navigation, logout, invalid-session/403 UI, all viewport widths, themes, keyboard/focus, safe-area spacing, and 44 px touch targets are **not run in browser**. No screenshots or recordings were captured. See `docs/FE_V01_V02_BROWSER_QA.md` for the evidence matrix and reproduction steps.
- `npm.cmd test -- --reporter=dot` — passed, 2 test files and 20 tests.
- `npm.cmd run lint` — passed.
- `npm.cmd run typecheck` — passed (`tsc -b`).
- `npm.cmd run build` — passed; Vite production bundle created.
- PWA install, manifest, and service-worker checks — not run; these remain outside this QA result.
