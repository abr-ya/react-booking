# Tasks

## 1. Production proxy configuration

- [ ] 1.1 Replace the example `netlify.toml` with the project version: build command `sed -i "s|API_BOOKING_STRING|${API_BOOKING_URL}|g" netlify.toml && npm run build`, an `/api/*  API_BOOKING_STRING:splat  200` redirect, and the `/*  /index.html  200` SPA fallback. Verify: `grep -c "API_BOOKING_STRING" netlify.toml` shows the placeholder in build command and redirect target.
- [ ] 1.2 Delete `public/_redirects`. Verify: `ls public/_redirects` fails; `netlify.toml` is the only redirect source.
- [ ] 1.3 Change the `.env` base to the relative path: `VITE_API_URL=/api/` (and update `.env.spec` comment if it needs one). Verify: a local `npm run build` succeeds and the built `dist` bundle contains `/api/` but no `31.187.73.201`.

## 2. Development proxy

- [ ] 2.1 Add the dev-server proxy to `vite.config.ts`: `server.proxy` forwarding `/api` to a target that defaults to `http://31.187.73.201:8800` and can be overridden via `VITE_DEV_API_TARGET`. Verify: `npm run dev`, open the running site, trigger a search — hotels load in the browser's Network tab as same-origin `/api/hotels?...` requests with backend responses.

## 3. Retire the broken `.env` generation

- [ ] 3.1 Remove the `build-n` script from `package.json` and delete `nenv.js`. Verify: `npm run` no longer lists `build-n`; `node nenv.js` fails with no such file.
- [ ] 3.2 Update `AGENTS.md` (Commands and Environment variables sections) and `README.md` (Scripts table) to drop `build-n` and describe the new ENV model (`API_BOOKING_URL` in Netlify, `VITE_DEV_API_TARGET` for local proxy override). Verify: `grep -rn "build-n" . --include="*.md" --include="*.json" --exclude-dir=node_modules` returns nothing.

## 4. Verification

- [ ] 4.1 Run `npm run lint` and `npm run build` — both pass.
- [ ] 4.2 Run `openspec validate ops-001 --strict` — passes.
- [ ] 4.3 Manual check on the deployed site after the Netlify ENV (`API_BOOKING_URL=http://31.187.73.201:8800/api`) is set and the change is deployed: `/api/hotels?limit=1` returns hotel JSON, and a SPA path like `/search` serves the app. If deployment happens outside this change, record the result in `docs/manual-testing-backlog.md` instead and note it here.

## Workflow follow-up

- Archive the change per docs/openspec-workflow.md (`openspec archive ops-001`), set the backlog row to `Done`.
- Report the branch name and the 4–5 sentence English summary.
