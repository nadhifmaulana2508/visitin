# FE/BE coordination
Two active agents only; other role documents are reference competencies. Owner coordinates decisions. Use separate feature branches/worktrees and integrate via reviewed PRs. Agree request/response/status/validation before parallel implementation. FE owns frontend; BE owns backend. Shared contracts require both to review. Each handoff records task ID, contract version, branch/commit, endpoint readiness, mock fixture, tests, blockers and next action. A task is done only after FE, BE and integration tests pass. No automatic agent messaging is assumed.
## Current handoff
V00 blueprint review completed. FE and BE approved Auth v1.0.1 for V02. Backend V01 is recorded on `codex/backend-v01-foundation`; Backend V02 implementation is ready for FE integration in `codex/backend-v02-auth`. FE V01 remains `PENDING_VISUAL_QA`; FE V02 remains `PENDING_INTEGRATION`. V03 Agent BE review is complete with changes requested; product-owner decisions remain before contract approval and FE feature implementation.

### Backend V01 — foundation
- Status: backend portion complete; no feature endpoints are exposed yet.
- Contract: `contracts/auth-v1.yaml` v1.0.0 approved by FE and BE; auth endpoints are scheduled for V02.
- Branch/commit: `codex/backend-v01-foundation` / `2b2ad30`.
- Endpoint readiness: `/api/v1` routing is registered.
- Mock fixture: none required for the foundation task.
- Tests: `composer test` passed (3 tests, 4 assertions); Pint passed; Composer validation passed with a missing-license warning; migrations passed locally on MariaDB 10.11.16.
- Blockers: local database is MariaDB, not MySQL; the CI workflow targets MySQL 8.4 but has not run remotely.
- Next: Backend V02 dummy auth, RBAC, and scope using the approved auth contract.

### Backend V02 — dummy auth, RBAC and assignment scope
- Status: backend implementation complete; ready for FE integration. Shared V02 remains open pending FE integration.
- Contract: `contracts/auth-v1.yaml` v1.0.1 approved by FE and BE. FE confirmed that the added `400` (non-stateful dummy login) and `403` (authenticated user without a configured role) do not change the browser flow.
- Branch/commit: `codex/backend-v02-auth`; commit recorded in the development progress after implementation.
- Endpoints: `GET /api/v1/auth/dummy-users`, `POST /api/v1/auth/dummy-login`, `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`; Sanctum CSRF endpoint remains at `GET /sanctum/csrf-cookie`.
- Authorization: Sanctum session for `/me` and `/logout`; dummy routes only in `local/testing`; Spatie roles and least-privilege permissions seeded. Admin has no customer-data permission. `user_assignments` retains history and exposes active-at-time queries.
- Mock fixture: three synthetic users with reserved `example.test` addresses and random unusable passwords; no real endpoints or credentials.
- Tests: 15 feature tests / 83 assertions passed; Pint, Composer validation and MariaDB migrations passed. Evidence recorded in `docs/TEST_REPORT.md`.
- Blockers: local MariaDB is not MySQL 8.4; CI's MySQL 8.4 job has not run. CSRF rejection (`419`) is handled by Sanctum but not exercised by the Laravel test suite because testing mode disables CSRF verification.
- Next: FE completes V01 visual QA, then integrates V02 auth against contract v1.0.1.

### FE V01 — shared mobile UI foundation
- Status: implementation is in place; visual QA is pending, so FE V01 remains open.
- Branch/commit: `main`; no commit created.
- Contract version/endpoints: not applicable to the app shell; approved auth contract for FE V02 is `contracts/auth-v1.yaml` v1.0.1.
- Endpoint readiness/mock fixture: BE V02 auth endpoints are ready for integration. Contract uses synthetic string IDs, a nested `role.code`, and a `200` dummy-login response containing the authenticated user. `capabilities` is not exposed. FE review confirmed that 400/403 cases do not change the browser flow.
- Tests: 6 UI tests, lint, typecheck, and production build passed; see `docs/TEST_REPORT.md`.
- Blocker: Chrome computer use was not approved and the in-app browser host was unavailable, so no manual viewport/theme/keyboard visual QA was captured.
- Next action: complete FE V01 visual QA. FE V02 implementation is available on `codex/fe-v02-auth-role-nav` and remains `PENDING_INTEGRATION` against Auth v1.0.1.

### FE V02 — authentication and role-based navigation
- Status: `PENDING_INTEGRATION`; the mock and HTTP adapters are implemented, but FE has not verified against the ready BE endpoints.
- Contract: BE handoff reports Auth v1.0.1 approved. This FE branch still contains Auth v1.0.0, while the current BE branch has Auth v1.0.2 marked `review`; canonical contract synchronization is pending before V02 integration. The current FE code returns generic auth error states for unexpected `400`/`403` responses.
- Branch/commit: `codex/fe-v02-auth-role-nav` / `0b84a2d` implementation, `a4547d8` handoff.
- Endpoint readiness: BE reports `GET /api/v1/auth/dummy-users`, `POST /api/v1/auth/dummy-login`, `GET /api/v1/auth/me`, and `POST /api/v1/auth/logout` ready. Sanctum/CORS integration still needs FE verification.
- Tests: 17 FE automated tests, lint, typecheck, and build passed for the mock/API adapter boundary; no FE-to-BE integration test has run.
- Next action: integrate FE with the approved Auth v1.0.1 contract after V03 contract review; keep status pending until integration succeeds.

### FE V03 — Prospect API contract draft
- Status: Agent BE review complete; changes requested. FE V03 feature implementation has not started pending product-owner decisions and contract approval.
- Contract: `contracts/prospects-v1.yaml` v1.0.0, status `proposed`.
- Branch: `codex/fe-v03-prospects`, based on `codex/fe-v02-auth-role-nav` commit `a4547d8`.
- Proposed endpoints: `GET /prospect-products`, `GET/POST /prospects`, `GET/PATCH /prospects/{prospectId}`.
- Proposed scope: AO Kredit only, own/currently assigned records; credit product catalog only Agro, Makaryo, Mikro; savings/deposit catalogs returned by API; status is read-only in V03; update appends timeline activity.
- Decisions requiring product-owner input: standalone prospect vs required customer link; required fields and phone normalization; duplicate policy; edit cutoff and product/category mutability; funding product catalog source.
- Next action: product owner resolves those business rules; FE and BE revise and approve the contract, then FE builds a matching mock adapter and implements the screens.

### Agent BE review — V03 contract v1.0.0
- Decision: changes requested; do not approve or implement against this draft yet. Endpoint shapes, Sanctum cookie/CSRF flow, `cache: no-store`, and AO Kredit scope are structurally acceptable. BE must derive ownership from the session and enforce own plus currently active assignment scope on list, detail, and mutation queries; FE must not submit an owner ID.
- Product-owner decisions required before V03 schema approval: whether a prospect may exist without a matched customer; required fields; accepted phone format/normalization; duplicate key, scope, and warn/block behavior; which fields remain editable and when; and the source/contents of savings and deposit catalogs. The current `credit-codes` values conflict with `docs/DECISIONS.md`, which leaves product codes pending. Keep the catalog API as the UI source, but remove unconfirmed codes and require BE to validate that `product_id` is active and belongs to the requested category.
- Contract changes: set `additionalProperties: false` on create and keep ownership/status/customer linkage server-controlled. Clarify whether `hold` and `closed` are valid response statuses or explicitly out of scope for V03; the workflow documents both while `ProspectStatusCode` omits them. Keep status transitions read-only in V03. Specify stable timeline event types/order for FE fixtures; newest-first and append-on-update are accepted. If `409` covers concurrent edits, define the revision token FE must send or remove that conflict case from V03.
- Auth version: the session-cookie and CSRF assumptions match the approved Auth flow, but this worktree's `contracts/auth-v1.yaml` is v1.0.0 while the handoff records v1.0.1 approval and a v1.0.2 review on the BE branch. Synchronize the canonical auth contract before integration. V01 remains `PENDING_VISUAL_QA`; V02 remains `PENDING_INTEGRATION`.

### FE response to Agent BE review — V03 contract
- Incorporated: credit product names are limited to Agro, Makaryo, and Mikro while product codes remain opaque API values; added `hold` and `closed` response statuses; whitelisted create fields with `additionalProperties: false`; removed the ungrounded `409` conflict response; status, ownership, and customer linkage are never submitted by FE; timeline event keys and newest-first ordering are specified.
- Remaining: customer linking, required fields/phone rules, duplicate behavior, edit cutoff, and configured funding catalog still require product-owner decisions. The contract remains `proposed`; no V03 feature code has started.

### Agent BE re-review — V03 contract at c8dbaaa
- Structural checks pass for opaque product codes, `hold`/`closed`, create-field whitelist, absence of `409`, server-controlled ownership/status/customer linkage, and stable V03 activity keys with newest-first ordering.
- Clarify one catalog note: `/prospect-products` requires a category query, so it supplies product entries, not discovery of the category options. Keep the contract `proposed` until the product-owner decisions above are resolved; this is not an approval.

### FE response to Agent BE re-review
- Applied: category choices follow `ProspectCategory`; `/prospect-products?category=...` returns configured products only for that selected category.
- `npx.cmd --yes @redocly/cli lint contracts/prospects-v1.yaml` passes with one repository-license warning. Contract remains `proposed` pending product-owner decisions.
