# FE queue
- [ ] V01 Mobile shell, shadcn tokens, component showcase
- [x] V02 Dummy login and role navigation — Auth v1.0.2 API integration verified
- [ ] V03–V07 Prospect, follow-up, RAC, pipeline, closing
- [ ] V08–V10 Portfolio, tasks, visits, commitments, reminders
- [ ] V11 PWA installation and mobile QA
Read shared backlog and contract before each task. Use mock responses until BE ready.

V01 status: `PENDING_VISUAL_QA`. Implementation remains open until manual visual QA at the required mobile and wider viewports, both themes, and keyboard navigation is verified.

V02 API integration passed against BE Auth v1.0.2 at `c895b89` on `codex/fe-v02-auth-role-nav`. Live API smoke coverage includes all three synthetic roles, session persistence, logout/401, roleless 403, and invalid CSRF 419. FE route/navigation tests and adapter tests pass. Visual/browser QA was not run: the browser access host was unavailable and automatic review rejected Chrome access. The mock adapter remains the development default; set `VITE_AUTH_MODE=api` to use the HTTP adapter. See `docs/DEVELOPMENT_PROGRESS.md`, `docs/TEST_REPORT.md`, and `tasks/HANDOFF.md`.
