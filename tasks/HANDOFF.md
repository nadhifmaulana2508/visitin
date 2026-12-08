# FE/BE coordination
Two active agents only; other role documents are reference competencies. Owner coordinates decisions. Use separate feature branches/worktrees and integrate via reviewed PRs. Agree request/response/status/validation before parallel implementation. FE owns frontend; BE owns backend. Shared contracts require both to review. Each handoff records task ID, contract version, branch/commit, endpoint readiness, mock fixture, tests, blockers and next action. A task is done only after FE, BE and integration tests pass. No automatic agent messaging is assumed.
## Current handoff
V00 blueprint review completed. FE and BE approved `contracts/auth-v1.yaml` v1.0.2. Backend V02 is ready on `codex/backend-v02-auth` at `c895b89`. FE V02 live API integration is verified. Browser QA was attempted again on FE commit `895cc95`; the browser host remains unavailable, so FE V01 is still `PENDING_VISUAL_QA` and V02 browser E2E remains unverified. Evidence and reproduction steps are in `docs/FE_V01_V02_BROWSER_QA.md`. The Prospects v1 contract on `codex/fe-v03-prospects` is still `proposed`; do not begin V03 feature code until the approved contract and owner decisions are recorded.

### Backend V01 — foundation
- Status: backend portion complete; no feature endpoints are exposed yet.
- Contract: `contracts/auth-v1.yaml` v1.0.0 approved by FE and BE; auth endpoints are scheduled for V02.
- Branch/commit: `codex/backend-v01-foundation` / `2b2ad30`.
- Endpoint readiness: `/api/v1` routing is registered.
- Mock fixture: none required for the foundation task.
- Tests: `composer test` passed (3 tests, 4 assertions); Pint passed; Composer validation passed with a missing-license warning; migrations passed locally on MariaDB 10.11.16.
- Blockers: local database is MariaDB, not MySQL; the CI workflow targets MySQL 8.4 but has not run remotely.
- Next: Backend V02 is complete at `c895b89`; see the handoff section below.

### Backend V02 — dummy auth, RBAC, and assignment scope
- Status: backend implementation complete; FE integration verified against the live development server.
- Contract: `contracts/auth-v1.yaml` v1.0.2, approved by FE and BE. FE accepts the added `400` non-stateful login and `403` roleless session behavior, plus generic string IDs from `/auth/me`.
- Branch/commit: `codex/backend-v02-auth` / `c895b89`.
- Endpoints: `GET /api/v1/auth/dummy-users`, `POST /api/v1/auth/dummy-login`, `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`; CSRF at `GET /sanctum/csrf-cookie`.
- Development URLs: API `http://localhost:8000/api/v1`; FE origin `http://localhost:5173`; CSRF `http://localhost:8000/sanctum/csrf-cookie`.
- Authorization: session auth is required for `/me` and `/logout`; Administrator has no prospects/portfolio customer permissions or branch assignment. FE navigation remains role-based and does not grant backend data access.
- Tests: BE `composer test` passed (18 tests/95 assertions), Pint passed, Composer validation passed with the repository license warning. MySQL 8.4 CI evidence is recorded in the backend handoff.
- Next: no Auth V02 backend work remains. Keep V01 visual QA separate from the V02 API integration result.

### FE V01 — shared mobile UI foundation
- Status: implementation is in place; visual QA is pending, so FE V01 remains open.
- Branch/commit: `main`; no commit created.
- Contract version/endpoints: not applicable to the app shell; Auth v1.0.2 is the approved FE/BE contract.
- Endpoint readiness/mock fixture: BE V02 auth endpoints are ready and FE integration passed. Contract uses synthetic string IDs, a nested `role.code`, and a `200` dummy-login response containing the authenticated user. `capabilities` is not exposed.
- Tests: 6 UI tests, lint, typecheck, and production build passed; see `docs/TEST_REPORT.md`.
- Blocker: Browser provider inventory was empty; the host reported unavailable and creating an in-app tab failed. No viewport/theme/keyboard/safe-area/touch-target screenshots were captured. See `docs/FE_V01_V02_BROWSER_QA.md`. FE V01 remains `PENDING_VISUAL_QA`.
- Next action: complete visual QA for FE V01 when browser access or a device/emulator is available; V02 API integration is already verified.

### FE V02 — authentication and role-based navigation
- Status: API integration passed. Browser E2E/visual QA was not run because the browser access host is unavailable; no browser pass is claimed.
- Contract: `contracts/auth-v1.yaml` v1.0.2, approved by FE and BE. FE contract copy is synchronized from backend commit `c895b89`.
- Branch/commit: `codex/fe-v02-auth-role-nav` / `278cefb` (`feat(frontend): integrate Auth v1.0.2 with backend`); initial implementation `0b84a2d`, handoff base `a4547d8`.
- Endpoint readiness: all four Auth endpoints and Sanctum CSRF are ready. Production credential login is outside Auth v1; the dummy selector remains development-only.
- Mock fixture: the three contract-defined synthetic users (`synthetic-ao-kredit`, `synthetic-ao-remedial`, `synthetic-administrator`) stored in the mock adapter's session storage.
- Adapter switch: development defaults to mock; `VITE_AUTH_MODE=api` selects the HTTP adapter without changing UI components. It uses credentialed Sanctum cookies, CSRF, and `no-store` auth requests.
- Tests: FE 20 tests, lint, typecheck, and build passed on commit `895cc95`. Live HTTP smoke passed for all three roles, repeated `/me`, logout/401, roleless 403, and invalid CSRF 419. Browser role flows and V01 visual checks remain not run; see `docs/TEST_REPORT.md` and `docs/FE_V01_V02_BROWSER_QA.md`.
- Admin boundary: backend least-privilege test confirms Administrator has no prospects/portfolio customer permission and no branch assignment; there is no FE or BE admin customer-data bypass.
- Next action: API integration is verified, but repeat the three-role flow and error states in a browser when access is available. Finish V01 visual QA independently. V03 remains blocked because `contracts/prospects-v1.yaml` is still `proposed` with product-owner rules unresolved.
