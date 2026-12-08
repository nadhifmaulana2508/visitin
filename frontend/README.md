# Visitin frontend

React, TypeScript, Vite, Tailwind CSS, and shadcn/ui. The app uses one phone-first shell up to 480px wide, with no desktop sidebar. Authentication follows the approved `../contracts/auth-v1.yaml` boundary.

## Local development

```sh
npm install
npm run dev
npm test
npm run lint
npm run typecheck
npm run build
```

Copy `.env.example` to `.env.local` to configure the auth adapter. Development uses the mock adapter by default. Set `VITE_AUTH_MODE=api` to call the Auth v1 endpoints; `VITE_API_BASE_URL` and `VITE_CSRF_COOKIE_URL` point to the BE origins. The API adapter uses credentialed Sanctum session cookies and CSRF, and stores no bearer token.

The synthetic user selector and component showcase are development-only. Feature destinations remain role-aware placeholders until their backlog tasks and APIs are implemented. BE Auth v1 endpoints are not ready for integration yet.
