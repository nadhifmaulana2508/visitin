# FE/BE coordination
Two active agents only; other role documents are reference competencies. Owner coordinates decisions. Use separate feature branches/worktrees and integrate via reviewed PRs. Agree request/response/status/validation before parallel implementation. FE owns frontend; BE owns backend. Shared contracts require both to review. Each handoff records task ID, contract version, branch/commit, endpoint readiness, mock fixture, tests, blockers and next action. A task is done only after FE, BE and integration tests pass. No automatic agent messaging is assumed.
## Current handoff
V00 blueprint review completed. FE and BE approved `contracts/auth-v1.yaml` v1.0.0. Backend V01 foundation is implemented on `codex/backend-v01-foundation`; backend evidence is recorded below. Shared V01 remains open while FE visual QA is pending. Implement only backend-owned files and publish actual test evidence before FE integration.

### Backend V01 — foundation
- Status: backend portion complete; no feature endpoints are exposed yet.
- Contract: `contracts/auth-v1.yaml` v1.0.0 approved by FE and BE; auth endpoints are scheduled for V02.
- Branch/commit: `codex/backend-v01-foundation` / `2b2ad30`.
- Endpoint readiness: `/api/v1` routing is registered.
- Mock fixture: none required for the foundation task.
- Tests: `composer test` passed (3 tests, 4 assertions); Pint passed; Composer validation passed with a missing-license warning; migrations passed locally on MariaDB 10.11.16.
- Blockers: local database is MariaDB, not MySQL; the CI workflow targets MySQL 8.4 but has not run remotely.
- Next: Backend V02 dummy auth, RBAC, and scope using the approved auth contract.

### FE V01 — shared mobile UI foundation
- Status: implementation is in place; visual QA is pending, so FE V01 remains open.
- Branch/commit: `main`; no commit created.
- Contract version/endpoints: not applicable to the app shell; approved auth contract for the next FE task is `contracts/auth-v1.yaml` v1.0.0.
- Endpoint readiness/mock fixture: auth endpoints are not ready; BE V01/V02 evidence is required before FE V02 integration. Contract uses synthetic string IDs, a nested `role.code`, and a `200` dummy-login response containing the authenticated user. `capabilities` is not in v1.0.0.
- Tests: 6 UI tests, lint, typecheck, and production build passed; see `docs/TEST_REPORT.md`.
- Blocker: Chrome computer use was not approved and the in-app browser host was unavailable, so no manual viewport/theme/keyboard visual QA was captured.
- Next action: finish visual QA for FE V01. FE V02 mock-first implementation is underway on `codex/fe-v02-auth-role-nav`; API integration remains pending BE endpoints.

### FE V02 — authentication and role-based navigation
- Status: UI, session state, route guards, role menus, profile, logout, and both auth adapters are implemented. V02 remains open until BE integration succeeds.
- Contract: `contracts/auth-v1.yaml` v1.0.0, approved by FE and BE; no contract changes were made.
- Branch/commit: `codex/fe-v02-auth-role-nav` / `0b84a2d` (`feat(frontend): add auth and role navigation`).
- Endpoint readiness: `GET /auth/dummy-users`, `POST /auth/dummy-login`, `GET /auth/me`, and `POST /auth/logout` are not ready in BE. Production credential login is outside Auth v1; the dummy user selector is development-only.
- Mock fixture: the three contract-defined synthetic users (`synthetic-ao-kredit`, `synthetic-ao-remedial`, `synthetic-administrator`) stored in the mock adapter's session storage.
- Adapter switch: development defaults to mock; `VITE_AUTH_MODE=api` selects the HTTP adapter without changing UI components. It uses credentialed Sanctum cookies, CSRF, and `no-store` auth requests.
- Tests: 17 automated tests passed; lint, typecheck, and production build passed. Details are in `docs/TEST_REPORT.md`.
- Blockers: BE endpoints and Sanctum/CORS integration are not ready. Manual browser visual QA remains pending for shared V01.
- Next action: BE implements Auth v1; FE configures API mode and runs integration tests. Keep V02 and V01 open until their separate gates pass.
