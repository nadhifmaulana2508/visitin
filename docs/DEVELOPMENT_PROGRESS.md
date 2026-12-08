# Progress

## 2026-12-08 — V00 blueprint review
- Reviewed all `docs/`, root and frontend agent instructions, `tasks/BACKLOG.md`, `tasks/FRONTEND.md`, `tasks/HANDOFF.md`, and the API contract workflow.
- Confirmed frontend scope is phone-first, with one app shell capped at 480px, bottom navigation, safe-area support, semantic themes, and no desktop sidebar.
- Recorded open business and integration rules in `tasks/BLOCKERS.md`; mock-first work can proceed without inventing those rules.
- Tests: not applicable; this task reviewed documentation only and no application exists yet.
- Next: frontend V01 shared shell, design tokens, and development component showcase. Backend V01 foundation has since been recorded in `tasks/HANDOFF.md`.

No backend runtime or production deployment has been verified by FE.

## 2026-12-08 — FE V01 foundation (implementation in place, QA pending)
- Added the React/TypeScript/Vite frontend foundation with actual shadcn/ui Radix Nova primitives, Geist, Lucide, Tailwind, semantic zinc tokens, and light/dark/system theme control.
- Added one phone-first app shell capped at 480px with safe-area spacing, five bottom-navigation destinations, 44px controls, and clear placeholders for unfinished modules. No desktop sidebar or dashboard layout was added.
- Added reusable app header, bottom navigation and page container, plus shared page header, filter bar/search input, feedback states, form section, status badge, currency formatter, and workflow stepper.
- Automated verification: `npm.cmd test -- --reporter=dot` (6/6 passed), `npm.cmd run lint` (passed), `npm.cmd run typecheck` (passed), and `npm.cmd run build` (passed).
- Manual visual QA is still pending. Automatic review did not approve computer use of Google Chrome, and the in-app browser host was unavailable; no viewport screenshots or manual theme/keyboard review were captured.
- API: V01 shell has no API dependency. FE/BE approved `contracts/auth-v1.yaml` v1.0.0 for upcoming FE V02; endpoints are not ready for integration.
- Next: complete browser visual QA at 320/360/390/430px and wider screens, verify both themes and keyboard navigation, then close FE V01. PWA installation remains a later V11 task.

## 2026-12-08 — BE V01 foundation (backend portion complete)
- Branch: `codex/backend-v01-foundation`; commit `2b2ad30`.
- Initialized Laravel 13.45.0 under `backend/`, set the default DB connection to MySQL, registered the `/api/v1` route prefix, and added a backend CI workflow targeting MySQL 8.4.
- No feature endpoints were exposed in V01; endpoint implementation starts only after the approved FE/BE contract.
- Verification: `composer test` passed (3 tests, 4 assertions); `vendor/bin/pint --test` passed; `composer validate --no-check-publish` passed with a warning that no license is specified.
- Database migration passed locally on MariaDB 10.11.16. Backend CI also passed on real MySQL 8.4 at commit `da88693`; see [GitHub Actions run](https://github.com/nadhifmaulana2508/visitin/actions/runs/48005805280).
- Next backend task: V02 dummy auth, RBAC, and assignment scope using the approved auth contract. Shared V01 remains open until FE visual QA is complete.

## 2026-12-08 — BE V02 auth and authorization (backend complete; FE integration pending)
- Branch/commit: `codex/backend-v02-auth` / `a135c4d` (branch/access middleware); base auth commit `8a78dc1`.
- Implemented the FE-approved auth contract v1.0.2: synthetic-user list, validated dummy login, Sanctum session `/me` and logout, JSON error envelope, credentialed exact-origin CORS, and login throttling.
- Added the branch master with a synthetic development fixture, Spatie role/permission tables, and seeded AO Kredit, AO Remedial, and Administrator with least-privilege permissions. AO users receive only the synthetic demo-branch assignment; Administrator has no customer-data permission or branch assignment.
- Added `user_assignments` with effective start/end timestamps, external source identifiers, retained history, and an active-at-time query scope.
- Registered role, permission, and record-assignment middleware. Assignment middleware denies access without a current matching assignment; collection endpoints must scope their query from the user's active assignments.
- Dummy users are synthetic, use reserved `example.test` emails and random unusable passwords, and are seeded only in local/testing. No frontend files or real integrations were changed.
- Verification: `composer test` passed (18 tests, 95 assertions); `vendor/bin/pint --test` passed; `composer validate --no-check-publish` passed with the existing missing-license warning.
- Migrations, including the branch master, passed against the isolated `visitin_v01_test` database on local MariaDB 10.11.16. Backend CI also passed migrations, tests, Composer validation, and Pint on MySQL 8.4 at commit `da88693`; see [GitHub Actions run](https://github.com/nadhifmaulana2508/visitin/actions/runs/48005805280).
- FE reviewed and approved auth contract v1.0.2. Shared V02 remains open until FE integration is verified; V03 also remains blocked on the prospect/customer relationship decision.
- 2026-12-08 BE V02 regression: `backend/scripts/csrf-http-regression.ps1` passed with `APP_ENV=local` and CSRF middleware active. Invalid-token login returned 419; valid-token login and authenticated `/auth/me` returned 200. Backend test commands and environment limits are recorded in `docs/TEST_REPORT.md`.
- Known verification gap: CSRF cookie setup is tested, but invalid-CSRF `419` behavior is not exercised because Laravel's test environment disables CSRF verification.
