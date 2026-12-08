# FE queue
- [ ] V01 Mobile shell, shadcn tokens, component showcase
- [x] V02 Dummy login and role navigation — Auth v1.0.2 API integration verified
- [ ] V03–V07 Prospect, follow-up, RAC, pipeline, closing
- [ ] V08–V10 Portfolio, tasks, visits, commitments, reminders
- [ ] V11 PWA installation and mobile QA
Read shared backlog and contract before each task. Use mock responses until BE ready.

V01 status: `PENDING_VISUAL_QA`. Keep it open until mobile/wider viewport, theme, and keyboard QA is recorded.

V02 status: `API_INTEGRATION_PASSED`. Live API smoke against BE Auth v1.0.2 commit `c895b89` passed for all three synthetic roles, session persistence, logout/401, roleless 403, and invalid CSRF 419. FE tests, lint, typecheck, format, and build passed. Manual browser QA was unavailable because the browser host could not be reached and Chrome access was rejected. V01 remains `PENDING_VISUAL_QA`.

The latest user instruction says to continue V03 using a Prospects v1 contract agreed with BE. However, the shared `contracts/prospects-v1.yaml` is still v1.0.0 with status `proposed`, and the Agent BE re-review confirms no approval is recorded. Product-owner decisions remain in `tasks/HANDOFF.md`; do not lock them into UI or mock behavior until the approved contract and decisions are recorded.
