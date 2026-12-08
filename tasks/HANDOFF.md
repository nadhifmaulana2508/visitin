# FE/BE coordination
Two active agents only; other role documents are reference competencies. Owner coordinates decisions. Use separate feature branches/worktrees and integrate via reviewed PRs. Agree request/response/status/validation before parallel implementation. FE owns frontend; BE owns backend. Shared contracts require both to review. Each handoff records task ID, contract version, branch/commit, endpoint readiness, mock fixture, tests, blockers and next action. A task is done only after FE, BE and integration tests pass. No automatic agent messaging is assumed.
## Current handoff
V00 blueprint review completed. FE and BE approved `contracts/auth-v1.yaml` v1.0.2. Backend V01 foundation is implemented on `codex/backend-v01-foundation`; backend evidence is recorded below. Shared V01 remains open while FE visual QA is pending. Backend V02 auth and RBAC are ready for FE integration; shared V02 remains open until that integration is verified. Implement only backend-owned files and publish actual test evidence before FE integration.

### Backend V01 — foundation
- Status: backend portion complete; no feature endpoints are exposed yet.
- Contract: `contracts/auth-v1.yaml` v1.0.0 approved by FE and BE; auth endpoints are scheduled for V02.
- Branch/commit: `codex/backend-v01-foundation` / `2b2ad30`.
- Endpoint readiness: `/api/v1` routing is registered.
- Mock fixture: none required for the foundation task.
- Tests: `composer test` passed (3 tests, 4 assertions); Pint passed; Composer validation passed with a missing-license warning; migrations passed locally on MariaDB 10.11.16.
- Verification: backend CI passed migrations, tests, Composer validation, and Pint on MySQL 8.4 at commit `da88693`; see [GitHub Actions run](https://github.com/nadhifmaulana2508/visitin/actions/runs/48005805280). The local database remains MariaDB 10.11.16.
- Next: Backend V02 dummy auth, RBAC, and scope using the approved auth contract.

### Backend V02 — dummy auth, RBAC and assignment scope
- Status: backend implementation complete; ready for FE integration. Shared V02 remains open pending FE integration.
- Contract: `contracts/auth-v1.yaml` v1.0.2 approved by FE and BE. FE confirmed that the added `400` (non-stateful dummy login) and `403` (authenticated user without a configured role) do not change the browser flow, and accepted the generic string type for `/auth/me` IDs.
- Branch/commit: `codex/backend-v02-auth` / latest head `c895b89`; auth and access implementation commits `8a78dc1` and `a135c4d`.
- Endpoints: `GET /api/v1/auth/dummy-users`, `POST /api/v1/auth/dummy-login`, `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`; Sanctum CSRF endpoint remains at `GET /sanctum/csrf-cookie`.
- Authorization: Sanctum session for `/me` and `/logout`; dummy routes only in `local/testing`; Spatie `role:`/`permission:` middleware and `assignment:` middleware are registered. Assignment checks require a current matching user assignment; Administrator receives no bypass. `user_assignments` retains history and exposes active-at-time queries.
- Development base URL: `http://localhost:8000/api/v1`; FE origin `http://localhost:5173`; CSRF URL `http://localhost:8000/sanctum/csrf-cookie`. Send credentials; the browser supplies Origin/Referer.
- Login request: `POST /auth/dummy-login`, `Accept: application/json`, `Content-Type: application/json`, body `{"user_id":"synthetic-ao-kredit"}` after fetching the CSRF cookie.
- Login response (200): `{"data":{"id":"synthetic-ao-kredit","name":"Demo AO Kredit","role":{"code":"ao_kredit","label":"AO Kredit"}}}`. Authenticated user is `GET /auth/me`; logout is `POST /auth/logout` with the session cookie and CSRF header.
- Mock fixture: three synthetic users with reserved `example.test` addresses and random unusable passwords; AO Kredit and AO Remedial receive a `BRANCH-DEMO` assignment, Administrator receives none. No real endpoints or credentials.
- Tests: 18 feature tests / 95 assertions passed, including role/permission and active assignment middleware; Pint, Composer validation and MariaDB migrations passed. Evidence recorded in `docs/TEST_REPORT.md`.
- CSRF regression: from `backend/`, run `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\csrf-http-regression.ps1`. It passed with `APP_ENV=local` and CSRF middleware active: invalid-token login `419`, valid-token login `200`, authenticated `/auth/me` `200`. It uses a temporary SQLite DB and synthetic seeders; it does not verify browser E2E, MySQL, or production proxies. See `docs/TEST_REPORT.md` for all commands and results.
- Backend checks: `composer test` - 18 tests / 95 assertions; `vendor/bin/pint --test` - passed; `composer validate --no-check-publish` - passed with the existing missing-license warning. Earlier MySQL 8.4 CI passed at `da88693`.
- Next: FE completes the browser auth/role-navigation flow against Auth v1.0.2; FE V01 visual QA remains a separate open gate.

### FE V01 — shared mobile UI foundation
- Status: implementation is in place; visual QA is pending, so FE V01 remains open.
- Branch/commit: `main`; no commit created.
- Contract version/endpoints: not applicable to the app shell; approved auth contract for FE V02 is `contracts/auth-v1.yaml` v1.0.2.
- Endpoint readiness/mock fixture: BE V02 auth endpoints are ready for integration. Contract uses synthetic string IDs, a nested `role.code`, and a `200` dummy-login response containing the authenticated user. `capabilities` is not exposed. FE review confirmed that 400/403 cases do not change the browser flow.
- Tests: 6 UI tests, lint, typecheck, and production build passed; see `docs/TEST_REPORT.md`.
- Blocker: Chrome computer use was not approved and the in-app browser host was unavailable, so no manual viewport/theme/keyboard visual QA was captured.
- Next action: finish visual QA for FE V01, then implement FE V02 against the approved auth contract v1.0.2.
