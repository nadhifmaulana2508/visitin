# FE V01/V02 Browser QA Evidence

Date: 2026-12-08  
Branch tested: `codex/fe-v02-auth-role-nav`  
Commit tested: `895cc95`  
Auth contract: v1.0.2  
Backend: `codex/backend-v02-auth` at `c895b89`

## Browser availability

- FE probe: `GET http://localhost:5173/` returned `200`.
- API probe: `GET http://localhost:8000/api/v1/auth/dummy-users` returned `200` with three synthetic users.
- Computer-use browser inventory returned no browser providers and reported `Browsers: Error: The browser access host is unavailable`.
- Opening `http://localhost:5173` in the in-app browser failed with `The browser access host is unavailable`.
- No browser session, viewport capture, screenshot, or recording was available. The checks below are **not run**, not passed.

## Requested browser flows

| Flow | Status | Evidence |
| --- | --- | --- |
| AO Kredit: select, login, `/auth/me`, refresh, role navigation, logout | Not run in browser | Browser provider unavailable |
| AO Remedial: select, login, `/auth/me`, refresh, role navigation, logout | Not run in browser | Browser provider unavailable |
| Administrator: select, login, `/auth/me`, refresh, role navigation, logout | Not run in browser | Browser provider unavailable |
| Invalid/expired session UI | Not run in browser | Browser provider unavailable |
| Authenticated roleless `403` UI | Not run in browser | Browser provider unavailable |

The earlier direct HTTP smoke is separate from browser evidence: it verified all three synthetic logins, repeated `/auth/me` with the same session cookie, logout then `401`, invalid CSRF `419`, and roleless `/auth/me` `403`. Automated FE tests cover role navigation, route guards, session restoration, expired session, and the unauthorized-session page. Neither result replaces browser E2E evidence.

## Viewport and interaction matrix

| Check | Target | Status | Evidence |
| --- | --- | --- | --- |
| Mobile layout | 320 px | Not run | No screenshot |
| Mobile layout | 360 px | Not run | No screenshot |
| Mobile layout | 390 px | Not run | No screenshot |
| Mobile layout | 430 px | Not run | No screenshot |
| Wider layout | 768 px and above | Not run | No screenshot |
| Theme | Light | Not run | No browser session |
| Theme | Dark | Not run | No browser session |
| Theme | System | Not run | No browser session |
| Keyboard/focus | Tab, Shift+Tab, Enter, Escape | Not run | No browser session |
| Safe area | Bottom inset on phone viewport | Not run | No device/emulator |
| Touch targets | Login and navigation controls, minimum 44 px | Not run | No measurable browser UI |

## Reproduction when a browser is available

1. Start the backend using `backend/README.md` and the Auth v1.0.2 URLs in `tasks/HANDOFF.md`.
2. In `frontend/.env.local`, set `VITE_AUTH_MODE=api`, `VITE_API_BASE_URL=http://localhost:8000/api/v1`, and `VITE_CSRF_COOKIE_URL=http://localhost:8000/sanctum/csrf-cookie`; run `npm run dev` and open `http://localhost:5173`.
3. At each requested width, capture the login page and authenticated shell. Select each synthetic role, confirm its own bottom navigation, open profile, refresh, confirm the session and role persist, then log out.
4. Check expired-session and roleless-403 states with isolated test sessions; do not change the Auth contract or use production data.
5. Repeat in light, dark, and system themes. Tab through controls and verify visible focus, keyboard activation and dismissal, safe-area spacing, and 44 px minimum touch targets. Save screenshots with the viewport width and role in each filename.

PWA installation, manifest, and service-worker behavior were not tested and are outside this QA result.
