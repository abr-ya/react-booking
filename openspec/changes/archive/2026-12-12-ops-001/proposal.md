# Proposal

## Why

The production redirect file hardcodes the backend IP (`public/_redirects` proxies `/api/*` to `http://31.187.73.201:8800/api/`), so any backend move requires a commit. Meanwhile the deployed app reaches the backend directly via the absolute `VITE_API_URL`, which puts the address into the client bundle and requires CORS on the backend. The `build-n` script is also broken as shipped: `nenv.js` writes `API_URL`/`MAP_KEY` into `.env`, and Vite only exposes `VITE_*` variables, so the generated file has never worked.

## What Changes

- Add `netlify.toml` with an `/api/*` proxy redirect whose target is a placeholder, substituted from the Netlify ENV variable (`API_BOOKING_URL`) by the build command. The backend address lives only in Netlify ENV.
- The frontend calls the API via the relative `/api/` path in production: same-origin requests, no CORS, no backend address in the bundle.
- Add a Vite dev-server proxy so `/api/` works locally without Netlify.
- Remove `public/_redirects` (superseded by `netlify.toml`; keeping both would leave two competing redirect sources).
- Retire the `build-n` script and `nenv.js` (its `.env` output is not Vite-compatible, and with the proxy approach no `.env` generation is needed for the API URL at all).

## Capabilities

### New Capabilities

- `api-proxying`: same-origin API access — the SPA sends all API requests to its own origin under `/api/`, and the hosting layer (Netlify in production, the Vite dev server locally) proxies them to the configured backend.

### Modified Capabilities

(none — `openspec/specs/` is empty, no existing capabilities to modify)

## Impact

- `netlify.toml` (new), `public/_redirects` (removed), `vite.config.ts` (dev proxy), `package.json` (drop `build-n`), `nenv.js` (removed), `.env` / `.env.spec` (`VITE_API_URL` becomes the relative `/api/` base).
- No change to `src/api/api.ts`: it already builds URLs from `VITE_API_URL`, so a relative value works without code edits.
- Netlify ENV must gain `API_BOOKING_URL=http://31.187.73.201:8800/api` (set in the Netlify admin UI, not in the repo).
