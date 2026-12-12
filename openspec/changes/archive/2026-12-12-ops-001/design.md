# Design

## Context

See proposal.md — Why. Today three mechanisms coexist: `public/_redirects` proxies `/api/*` to a hardcoded IP, the SPA calls the backend directly via the absolute `VITE_API_URL` (so the redirect is effectively unused and CORS must be allowed on the backend), and `build-n`/`nenv.js` generate a non-Vite-compatible `.env`. The API layer (`src/api/api.ts`) builds every URL from `import.meta.env.VITE_API_URL`, so a relative value requires no code change there.

## Goals / Non-Goals

**Goals:**
- One source of truth for production redirects: `netlify.toml`.
- The backend address exists only in hosting ENV, never in the repo or the client bundle.
- Identical request paths (`/api/...`) in development and production.

**Non-Goals:**
- Changing any API call code, endpoints, or the backend itself.
- Multi-environment (staging/preview) deploy configuration — a single production backend is enough for now.
- The Cloudinary keys or `MAP_KEY`: only the API URL moves to hosting ENV.

## Decisions

### 1. `sed` substitution in the Netlify build command

`netlify.toml` redirect targets do not interpolate environment variables, so the build command substitutes a placeholder (`API_BOOKING_STRING`) with the ENV value before building, following the pattern already proven in the user's example project.

Alternatives considered:
- *Keep `public/_redirects` with a hardcoded IP* — rejected: the address lands in the repo, and switching backends needs a commit.
- *Bake the backend URL into `VITE_API_URL` at build time* — rejected: the address ends up in the client bundle and CORS stays required.

### 2. Relative `/api/` as the API base

`VITE_API_URL` becomes `/api/` for production, and `src/api/api.ts` falls back to `/api/` when the variable is unset (`useFetch` reuses that `baseUrl` instead of reading `import.meta.env` again). Same-origin requests remove the CORS dependency entirely, and the build needs no env variable to produce correct URLs.

### 3. Vite dev proxy instead of a direct URL in the local `.env`

`vite.config.ts` gets `server.proxy: { "/api": { target: <dev target>, changeOrigin: true } }`. The dev target comes from the `VITE_DEV_API_TARGET` environment variable only — no backend address is hardcoded in the config, and `npm run dev` aborts with a clear message when the variable is missing. This keeps one code path: the SPA always calls `/api/`.

Alternative considered: a direct absolute URL in the local `.env` — rejected because dev and prod behavior would diverge (CORS, headers, cookies) and every developer's `.env` would again leak the address.

### 4. Retire `build-n` / `nenv.js`

With the proxy approach, production needs no `.env` generation at all: the app uses the constant `/api/` base. `nenv.js` writes `API_URL`/`MAP_KEY` (non-Vite names), so it has never produced a working `.env`; removing it eliminates broken tooling. The plain `npm run build` stays the Netlify build command (prefixed by the `sed` step).

## Risks / Trade-offs

- [Netlify ENV var missing or misnamed → build succeeds but `/api/*` 404s] → Mitigation: verify `API_BOOKING_URL` is set in the Netlify admin UI before the first deploy of this change; check the deployed `/api/hotels?...` response manually.
- [Proxying hides backend latency/limits behind the Netlify function-free path] → Mitigation: acceptable for a learning project; redirects are Netlify's CDN edge feature, not a function invocation.
- [`sed -i` in the build command runs on Netlify's Linux build image] → Mitigation: the same pattern is proven in the user's example project on Netlify; local builds never execute the `sed` step. Note that the substitution also rewrites the placeholder inside the build command line itself, so a locally substituted `netlify.toml` must never be committed — the address would leak into the repo.
- [Removing `build-n` could surprise anyone relying on it] → Mitigation: it is documented in README/AGENTS as part of this change; the script it replaces has never worked as intended.

## Migration Plan

1. Merge the change and set `API_BOOKING_URL=http://31.187.73.201:8800/api` in the Netlify admin UI.
2. Deploy; manually verify `/api/hotels?limit=1` through the deployed site and a SPA route (e.g. `/search`) still resolves.
3. Rollback: revert the commit — `public/_redirects` returns with the old hardcoded proxy, no ENV cleanup needed.
