# Tasks

## 1. Production proxy configuration

- [x] 1.1 Replace the example `netlify.toml` with the project version: build command `sed -i "s|API_BOOKING_STRING|${API_BOOKING_URL}|g" netlify.toml && npm run build`, `publish = "dist"`, an `/api/*  API_BOOKING_STRING/:splat  200` redirect, and the `/*  /index.html  200` SPA fallback (`API_BOOKING_URL` has no trailing slash, e.g. `http://31.187.73.201:8800/api`). Verify: `grep -n "API_BOOKING_STRING" netlify.toml` shows the placeholder in the build command and in the redirect target.
- [x] 1.2 Delete `public/_redirects`. Verify: `ls public/_redirects` fails; `netlify.toml` is the only redirect source.
- [x] 1.3 Change the `.env` base to the relative path: `VITE_API_URL=/api/` (and update `.env.spec` comment if it needs one). Verify: a local `npm run build` succeeds and the built `dist` bundle contains `/api/` but no `31.187.73.201`.
- [x] 1.4 Default the API base in code so a deploy needs no env variable for it: `baseUrl` in `src/api/api.ts` falls back to `/api/` (and `useFetch` reuses that `baseUrl` instead of reading `import.meta.env` again). Verify: `mv .env /tmp && npx vite build` — the bundle contains `VITE_API_URL||"/api/"` and no `undefinedhotels`.

## 2. Development proxy

- [x] 2.1 Add the dev-server proxy to `vite.config.ts`: `server.proxy` forwarding `/api` to `VITE_DEV_API_TARGET` read from the environment (no hardcoded backend address), with a fail-fast error when the variable is missing in dev. Verify: `npm run dev` without the variable reports the error; with it set, open the running site and trigger a search — hotels load in the browser's Network tab as same-origin `/api/hotels?...` requests with backend responses.

## 3. Retire the broken `.env` generation

- [x] 3.1 Remove the `build-n` script from `package.json` and delete `nenv.js`. Verify: `npm run` no longer lists `build-n`; `node nenv.js` fails with no such file.
- [x] 3.2 Update `AGENTS.md` (Commands and Environment variables sections) and `README.md` (Scripts table) to drop `build-n` and describe the new ENV model (`API_BOOKING_URL` in Netlify, `VITE_DEV_API_TARGET` for local proxy override). Verify: `grep -rn "build-n" . --include="*.md" --include="*.json" --exclude-dir=node_modules --exclude-dir=openspec --exclude-dir=dist` returns nothing (the change artifacts keep the historical mentions).

## 4. Verification

- [x] 4.1 Run `npm run lint` and `npm run build` — both pass.
- [x] 4.2 Run `openspec validate ops-001 --strict` — passes.
- [x] 4.3 Manual check on the deployed site after the Netlify ENV (`API_BOOKING_URL=http://31.187.73.201:8800/api`) is set and the change is deployed: `/api/hotels?limit=1` returns hotel JSON, and a SPA path like `/search` serves the app. Verify: both requests `200`; the Network tab shows same-origin `/api/...` URLs with no backend host.

## Verification record

Run on branch `ops-001`:

| Check | Command | Result |
| --- | --- | --- |
| Placeholder in `netlify.toml` | `grep -n "API_BOOKING_STRING" netlify.toml` | two hits: build command (line 2) and redirect target `API_BOOKING_STRING/:splat` (line 6) |
| No stray redirect file | `ls public/_redirects` | no such file; `public/` holds only static images |
| No absolute backend in bundle | `npm run build` + `grep -c "31.187.73.201" dist/assets/*.js` | `0`; bundle contains `/api/` only |
| Bundle without any env file | `mv .env /tmp && npx vite build`, then `grep -o 'VITE_API_URL||"/api/"'` and `grep -c "undefinedhotels"` | base resolves to `VITE_API_URL||"/api/"`, `undefinedhotels` count is `0` |
| Dev proxy, API path | `npm run dev`, `curl "http://localhost:5173/api/hotels?limit=1"` | `200`, JSON array with hotels (proxied to the backend) |
| Dev proxy without a target | `mv .env /tmp && npm run dev` | aborts with `VITE_DEV_API_TARGET is not set…` and a `.env`/`.env.spec` hint |
| Build without a target | `mv .env /tmp && npm run build` | succeeds — the variable is only needed by the dev server |
| Dev proxy, SPA path | `curl -o /dev/null -w "%{http_code}" http://localhost:5173/search` | `200` (index.html) |
| `sed` substitution | `API_BOOKING_URL=http://31.187.73.201:8800/api sed "s|API_BOOKING_STRING|${API_BOOKING_URL}|g" netlify.toml` | redirect target becomes `http://31.187.73.201:8800/api/:splat`, SPA fallback and `publish = "dist"` unchanged |
| Production layer emulated locally | `npm run build`, then a throwaway Node server serving `dist/` with the two Netlify rules (`/api/*` proxied, everything else → `index.html`) | `GET /api/hotels?limit=1` → `200 application/json` (hotel JSON), `GET /search` → `200 text/html`, `GET /` → `200 text/html` |
| Scripts table | `npm run` | five scripts, no `build-n` |
| `nenv.js` removed | `node nenv.js` | `Cannot find module` |
| Stale docs mentions | `grep -rn "build-n" . --include="*.md" --include="*.json" --exclude-dir=node_modules --exclude-dir=openspec --exclude-dir=dist` | no output |
| Lint | `npm run lint` | passes |
| Build | `npm run build` | passes (tsc + vite; only the pre-existing >500 kB chunk warning) |
| Spec validation | `openspec validate ops-001 --strict` | `Change 'ops-001' is valid` |
| Deployed site — API proxy (task 4.3) | `curl "<deploy>/api/hotels?limit=1"` | `200 application/json; charset=utf-8`, hotel JSON (target substituted from `API_BOOKING_URL`) |
| Deployed site — API detail | `curl "<deploy>/api/hotels/with-rooms/65d8e8198aac7503520147e7"` | `200` |
| Deployed site — SPA routes | `curl "<deploy>/"`, `curl "<deploy>/search"`, `curl "<deploy>/hotel/65d8e8198aac7503520147e7"` | `200 text/html` for all three |
| Deployed bundle | `curl "<deploy>/assets/index-*.js"` then `grep -c "undefinedhotels"` / `grep -c "31.187.73.201"` | `0` and `0`; the base is `VITE_API_URL||"/api/"` |

The deploy checked was `https://6b1d7583a797f4abc70beec8--abr-booking.netlify.app` (branch deploy of `ops-001`, built after `API_BOOKING_URL` was set).

Deferred until the branch is deployed: task 4.3 (the Netlify check). It stays in this change — the change is not archived until it passes. Completed on the `ops-001` branch deploy (see the verification table).

## Workflow follow-up

- Push the branch and let Netlify build it, run task 4.3, then archive the change per docs/openspec-workflow.md (`openspec archive ops-001`) and set the backlog row to `Done`.
- Report the branch name and the 4–5 sentence English summary.
