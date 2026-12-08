# Visitin frontend

React, TypeScript, Vite, Tailwind CSS, and shadcn/ui. The app uses one phone-first shell up to 480px wide, with no desktop sidebar. Authentication follows the approved `../contracts/auth-v1.yaml` v1.0.2 contract.

## Local development

```sh
npm install
npm run dev
npm test
npm run lint
npm run typecheck
npm run build
```

Copy `.env.example` to `.env.local` to configure the auth adapter. Development uses the mock adapter by default. To integrate with the local BE, set:

```dotenv
VITE_AUTH_MODE=api
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_CSRF_COOKIE_URL=http://localhost:8000/sanctum/csrf-cookie
```

The HTTP adapter uses credentialed Sanctum session cookies and CSRF, and stores no bearer token. Set `VITE_AUTH_MODE=mock` (or leave it unset) to use the development mock without changing UI components.

The synthetic user selector and component showcase are development-only. Feature destinations remain role-aware placeholders until their backlog tasks and APIs are implemented. FE V02 was exercised against BE Auth v1.0.2 at commit `c895b89`; see `../tasks/HANDOFF.md` and `../docs/TEST_REPORT.md` for the live API smoke results and browser QA limitation.
