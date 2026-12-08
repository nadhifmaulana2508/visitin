# QA integration queue
Third active agent: Tech Lead & QA Integrator. Initial reported state (not independently verified): FE V01 pending visual QA; FE V02 implemented with 17 passing tests, branch codex/fe-v02-auth-role-nav, reported documentation commit a4547d8; BE V01 implemented; BE V02 implemented with 18 tests/95 assertions and MySQL CI, branch codex/backend-v02-auth, reported commit c895b89. Auth v1.0.2 reported agreed. V02 shared gate open.
- [ ] Fetch current FE/BE branch heads and inspect contracts and handoffs.
- [ ] Create isolated integration worktree/branch; preserve agent branches and resolve conflicts through review.
- [ ] Run actual auth integration for three roles, refresh, logout, 401/403/419, active assignment and no admin bypass.
- [ ] Verify V01/V02 visual QA if browser permitted; otherwise record blocker and manual checklist.
- [ ] Review V03 contract readiness and assign FE/BE next actions.
- [ ] Prepare reviewed integration PR and owner summary.
## Report format
Task | FE status | BE status | Integration status | Evidence | Blocker | Owner | Next action. Distinguish reported from verified. No automatic merge or production deployment.

## Mandatory next-step recommendations
After every review, produce a concise Indonesian owner report with verified FE/BE progress, code review findings, integration and QA evidence, prioritized blockers, next FE task and next BE task, dependencies, parallel-work eligibility and owner decisions. Always include two complete copy-paste-ready prompts, one for FE and one for BE, grounded in current branch heads and actual evidence. Each prompt specifies task ID, scope, prerequisites, contract version if verified, acceptance criteria, tests, documentation/handoff and branch strategy. If blocked, provide a targeted fix or safe independent task instead of inventing readiness. Do not advance beyond unresolved critical security or integration gates; allow independent work only with documented risk. Update queue and handoff; distinguish recommendations from completed actions. No automatic dispatch or merge.
