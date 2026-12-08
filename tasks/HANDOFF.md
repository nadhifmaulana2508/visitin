# FE/BE coordination
Two active agents only; other role documents are reference competencies. Owner coordinates decisions. Use separate feature branches/worktrees and integrate via reviewed PRs. Agree request/response/status/validation before parallel implementation. FE owns frontend; BE owns backend. Shared contracts require both to review. Each handoff records task ID, contract version, branch/commit, endpoint readiness, mock fixture, tests, blockers and next action. A task is done only after FE, BE and integration tests pass. No automatic agent messaging is assumed.
## Current handoff
V00 blueprint review completed. FE and BE approved Auth v1.0.2. Backend V02 is complete on `codex/backend-v02-auth` at `c895b89`; FE live API integration is verified on `codex/fe-v02-auth-role-nav` at `278cefb` (handoff `895cc95`). FE V01 remains `PENDING_VISUAL_QA` because Chrome review was blocked. V03 remains held because `contracts/prospects-v1.yaml` is still `proposed` and Agent BE confirms no approval is recorded, despite the latest user instruction referring to an agreed contract.

### Backend V01 — foundation
- Status: backend portion complete; no feature endpoints are exposed yet.
- Contract: `contracts/auth-v1.yaml` v1.0.0 approved by FE and BE; auth endpoints are scheduled for V02.
- Branch/commit: `codex/backend-v01-foundation` / `2b2ad30`.
- Endpoint readiness: `/api/v1` routing is registered.
- Mock fixture: none required for the foundation task.
- Tests: `composer test` passed (3 tests, 4 assertions); Pint passed; Composer validation passed with a missing-license warning; migrations passed locally on MariaDB 10.11.16.
- Blockers: local database is MariaDB, not MySQL; the CI workflow targets MySQL 8.4 but has not run remotely.
- Next: Backend V02 is complete at `c895b89`; see the current handoff below.

### Backend V02 — dummy auth, RBAC and assignment scope
- Status: backend implementation complete; FE API integration verified.
- Contract: `contracts/auth-v1.yaml` v1.0.2 approved by FE and BE. The contract includes `400` for non-stateful dummy login, `403` for an authenticated session without a configured role, and generic string IDs from `/auth/me`.
- Branch/commit: `codex/backend-v02-auth` / `c895b89`.
- Endpoints: `GET /api/v1/auth/dummy-users`, `POST /api/v1/auth/dummy-login`, `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`; Sanctum CSRF endpoint remains at `GET /sanctum/csrf-cookie`.
- Authorization: Sanctum session for `/me` and `/logout`; dummy routes only in `local/testing`; Spatie roles and least-privilege permissions seeded. Admin has no customer-data permission. `user_assignments` retains history and exposes active-at-time queries.
- Mock fixture: three synthetic users with reserved `example.test` addresses and random unusable passwords; no real endpoints or credentials.
- Tests: `composer test` passed (18 tests/95 assertions), Pint and Composer validation passed; MySQL 8.4 CI passed at `da88693`. A live smoke verified invalid CSRF `419`.
- FE live smoke: all three roles logged in; repeated `/me` retained the session; logout returned `/me` to 401; roleless `/me` returned 403. Runtime used a temporary SQLite database so existing database data was untouched.
- Next: V02 API integration is verified. V01 visual QA remains a separate open gate.

### FE V01 — shared mobile UI foundation
- Status: implementation is in place; visual QA is pending, so FE V01 remains open.
- Branch/commit: `main`; no commit created.
- Contract version/endpoints: not applicable to the app shell; Auth v1.0.2 is the approved FE/BE contract.
- Endpoint readiness/mock fixture: BE V02 auth endpoints are ready and FE integration passed. Contract uses synthetic string IDs, a nested `role.code`, and a `200` dummy-login response containing the authenticated user. `capabilities` is not exposed.
- Tests: 6 UI tests, lint, typecheck, and production build passed; see `docs/TEST_REPORT.md`.
- Blocker: browser host was unavailable and automatic review rejected access to the open Chrome window, so no manual viewport/theme/keyboard visual QA was captured. FE V01 remains `PENDING_VISUAL_QA`.
- Next action: complete FE V01 visual QA when browser access is available; FE V02 API integration is verified.

### FE V02 — authentication and role-based navigation
- Status: Auth API integration passed. Browser E2E/visual QA was not run because Chrome access was blocked.
- Contract: `contracts/auth-v1.yaml` v1.0.2, approved by FE and BE; synchronized from backend commit `c895b89`.
- Branch/commit: `codex/fe-v02-auth-role-nav` / `278cefb` (`feat(frontend): integrate Auth v1.0.2 with backend`); handoff commit `895cc95`; initial implementation `0b84a2d`.
- Endpoint readiness: dummy users, dummy login, `/auth/me`, `/auth/logout`, and Sanctum CSRF are ready and live-smoke verified. Production credential login is outside Auth v1; dummy selector remains development-only.
- Tests: FE 20 tests, lint, typecheck, build, and format passed. Live HTTP smoke passed for three roles, session persistence, logout/401, unauthenticated 401, invalid-CSRF 419, and roleless 403; see `docs/TEST_REPORT.md`.
- Admin boundary: BE permission test confirms Administrator has no prospects/portfolio customer permissions and no branch assignment. FE has no admin customer-data bypass.
- Next action: V02 API integration is verified; finish V01 visual QA independently.

### FE V03 — Prospect API contract draft
- Status: V02 Auth integration is merged into the branch; FE V03 feature implementation has not started because the Prospect contract remains unapproved.
- Contract: `contracts/prospects-v1.yaml` v1.0.0, status `proposed`.
- Branch/commit: `codex/fe-v03-prospects` / `bb51097` (merges V02 integration commits `278cefb` and `895cc95`).
- Proposed endpoints: `GET /prospect-products`, `GET/POST /prospects`, `GET/PATCH /prospects/{prospectId}`.
- Proposed scope: AO Kredit only, own/currently assigned records; credit product catalog only Agro, Makaryo, Mikro; savings/deposit catalogs returned by API; status is read-only in V03; update appends timeline activity.
- Decisions requiring product-owner input: standalone prospect vs required customer link; required fields and phone normalization; duplicate policy; edit cutoff and product/category mutability; funding product catalog source.
- Latest instruction says to continue based on an agreed Prospects v1 contract, but no approved version or decisions are recorded in the shared worktree. Agent BE re-review explicitly says the current v1.0.0 draft remains proposed, not approved.
- Next action: record the approved Prospects v1 version and unresolved business-rule decisions in `tasks/HANDOFF.md`; then implement FE V03 on that contract.

### Agent BE review — V03 contract v1.0.0
- Decision: changes requested; do not approve or implement against this draft yet. Endpoint shapes, Sanctum cookie/CSRF flow, `cache: no-store`, and AO Kredit scope are structurally acceptable. BE must derive ownership from the session and enforce own plus currently active assignment scope on list, detail, and mutation queries; FE must not submit an owner ID.
- Product-owner decisions required before V03 schema approval: whether a prospect may exist without a matched customer; required fields; accepted phone format/normalization; duplicate key, scope, and warn/block behavior; which fields remain editable and when; and the source/contents of savings and deposit catalogs. The current `credit-codes` values conflict with `docs/DECISIONS.md`, which leaves product codes pending. Keep the catalog API as the UI source, but remove unconfirmed codes and require BE to validate that `product_id` is active and belongs to the requested category.
- Contract changes: set `additionalProperties: false` on create and keep ownership/status/customer linkage server-controlled. Clarify whether `hold` and `closed` are valid response statuses or explicitly out of scope for V03; the workflow documents both while `ProspectStatusCode` omits them. Keep status transitions read-only in V03. Specify stable timeline event types/order for FE fixtures; newest-first and append-on-update are accepted. If `409` covers concurrent edits, define the revision token FE must send or remove that conflict case from V03.
- Auth version: synchronized to the approved Auth v1.0.2 contract. V01 remains `PENDING_VISUAL_QA`; V02 API integration is verified.

### FE response to Agent BE review — V03 contract
- Incorporated: credit product names are limited to Agro, Makaryo, and Mikro while product codes remain opaque API values; added `hold` and `closed` response statuses; whitelisted create fields with `additionalProperties: false`; removed the ungrounded `409` conflict response; status, ownership, and customer linkage are never submitted by FE; timeline event keys and newest-first ordering are specified.
- Remaining: customer linking, required fields/phone rules, duplicate behavior, edit cutoff, and configured funding catalog still require product-owner decisions. The contract remains `proposed`; no V03 feature code has started.

### Agent BE re-review — V03 contract at c8dbaaa
- Structural checks pass for opaque product codes, `hold`/`closed`, create-field whitelist, absence of `409`, server-controlled ownership/status/customer linkage, and stable V03 activity keys with newest-first ordering.
- Clarify one catalog note: `/prospect-products` requires a category query, so it supplies product entries, not discovery of the category options. Keep the contract `proposed` until the product-owner decisions above are resolved; this is not an approval.

### FE response to Agent BE re-review
- Applied: category choices follow `ProspectCategory`; `/prospect-products?category=...` returns configured products only for that selected category.
- `npx.cmd --yes @redocly/cli lint contracts/prospects-v1.yaml` passes with one repository-license warning. Contract remains `proposed` pending product-owner decisions.
