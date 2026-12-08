# FE queue
- [ ] V01 Mobile shell, shadcn tokens, component showcase
- [ ] V02 Dummy login and role navigation
- [ ] V03–V07 Prospect, follow-up, RAC, pipeline, closing
- [ ] V08–V10 Portfolio, tasks, visits, commitments, reminders
- [ ] V11 PWA installation and mobile QA
Read shared backlog and contract before each task. Use mock responses until BE ready.

V01 status: `PENDING_VISUAL_QA`. Implementation remains open until manual visual QA at the required mobile and wider viewports, both themes, and keyboard navigation is verified.

V02 UI and auth adapter are implemented on `codex/fe-v02-auth-role-nav`. V02 remains open until the BE Auth v1 endpoints are available and FE/BE integration tests pass. The mock adapter is the development default; set `VITE_AUTH_MODE=api` to use the contract-backed HTTP adapter. See `docs/DEVELOPMENT_PROGRESS.md`, `docs/TEST_REPORT.md`, and `tasks/HANDOFF.md`.
