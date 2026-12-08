# FE/BE coordination
Two active agents only; other role documents are reference competencies. Owner coordinates decisions. Use separate feature branches/worktrees and integrate via reviewed PRs. Agree request/response/status/validation before parallel implementation. FE owns frontend; BE owns backend. Shared contracts require both to review. Each handoff records task ID, contract version, branch/commit, endpoint readiness, mock fixture, tests, blockers and next action. A task is done only after FE, BE and integration tests pass. No automatic agent messaging is assumed.
## Current handoff
Blueprint only; V01 pending.

## Conditional RAC revision (2026-12-08; supersedes conflicting earlier scope)
Three active agents per root AGENTS.md. QA coordinates change review. FE/BE agree conditional RAC contract before implementation; inspect existing V03 branches and avoid rewriting working auth. Exact business thresholds and product mapping must be provided privately; public fixtures synthetic. QA provides next prompts and integration evidence.
