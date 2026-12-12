# Manual Testing Backlog

Checks that cannot run as part of a change (deploy-only, environment-dependent,
or time-consuming). A deferred check leaves the change's `tasks.md` and lands
here, linked to the change that motivated it. Rows are never deleted — update
`Status` and keep the history.

| ID | Change | Check | Expected result | Status |
| --- | --- | --- | --- | --- |
| `manual-001-netlify-proxy` | `ops-001` | After `API_BOOKING_URL=http://31.187.73.201:8800/api` is set in the Netlify admin UI and the change is deployed: open `https://<site>/api/hotels?limit=1`, then `https://<site>/search` | `/api/hotels?limit=1` returns hotel JSON with status 200; `/search` serves the SPA (`index.html`) with status 200; no backend address appears in the Network tab's request URLs | `Pending` |
