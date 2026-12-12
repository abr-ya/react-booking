# AGENTS.md

Instructions for AI agents (Claude Code, Codex, etc.) working in this repository.

## About the project

A hotel search & booking SPA (a learning project, a booking.com clone): React 18 + TypeScript + Vite. Data comes from an external REST API (the `VITE_API_URL` variable); there is no backend in this repository. It has a public part (search, hotel page, authorization) and an admin part (hotel list, hotel creation).

**All documentation files in this project are written in English.**

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # tsc (type check) + vite build
npm run lint      # eslint (errors only, --quiet)
npm run fix       # eslint --fix
npm run preview   # local preview of the built dist
```

There are no tests in the project — the minimum after changes: `npm run lint` and `npm run build` (the build fails on type errors).

## Environment variables

- `VITE_API_URL` — optional, defaults to `/api/` in code (`src/api/api.ts`). Keep it `/api/`: the SPA calls its own origin and the hosting layer proxies `/api/*` to the backend — `netlify.toml` in production, `vite.config.ts` in development. The spec lives in `.env.spec`.
- `VITE_DEV_API_TARGET` — required for `npm run dev`: the backend origin the dev proxy forwards `/api/*` to (no `/api` suffix, e.g. `http://localhost:8800`). Not used in production builds. The dev server refuses to start without it — no backend address is hardcoded in the config.
- `API_BOOKING_URL` — production only, set in the Netlify admin UI (e.g. `http://31.187.73.201:8800/api`). The Netlify build command substitutes it into `netlify.toml`; the address never lives in the repo or the client bundle.
- `.env` is not stored in git (copy the keys from `.env.spec`); no `.env` generation step is needed for deploys.

## Structure

```
src/
├── api/          # axios instance (src/api/axios.ts) and all API requests (src/api/api.ts)
├── app/          # Redux Toolkit: store.ts, slices (hotel, search, user),
│                 #   storage.ts (user persistence to localStorage), normalize.ts
├── components/   # reusable UI components (Button, Input, Heading, Header,
│                 #   Footer, Navbar, DatesPicker, Loader, ReserveModal); barrel index.ts
├── pages/        # public pages: Home, SearchPage, HotelPage, auth (Login/Register), Error404
├── pages2admin/  # admin pages: AdminHome, CreateHotel
├── interfaces/   # TS interfaces (hotel, room, user, auth, form, service)
├── hooks/        # useFetch
├── data/         # static data (topCities, hotelPhotos)
├── utils/        # dateHelper, rtkHelper
├── layout/       # Layout — the wrapper for all routes
└── constants.ts  # localStorage key, date format, image paths
```

- Routes are declared in `src/App.tsx` via `createBrowserRouter` (react-router-dom v6).
- The user part of the state is persisted to localStorage under the key from `LOCAL_STORAGE_KEY` (`store.subscribe` in `store.ts`).
- State types: `RootState` / `AppDispatch`, hooks `useAppSelector` / `useAppDispatch` from `src/app/store.ts`.

## Import aliases

`@` → `src/`, `@components` → `src/components`, `@data` → `src/data`. Declared in both `vite.config.ts` and `tsconfig.json` — when adding a new alias, update both places.

## Conventions

- **Styling**: CSS Modules (`*.module.css`) plus SCSS for some blocks; global styles in `src/index.css`.
- **Prettier**: width 120, semicolons, trailing commas — do not reformat other people's code to your own scheme.
- **Naming**: components in PascalCase, slice files as `<name>.slice.ts`, interfaces as `I<Name>` (`IHotel` etc.).
- **API functions** in `src/api/api.ts` are historically named `xxxReguest` (a typo) — keep the existing spelling when editing nearby code, do not mix two spellings in one file.
- **Forms**: react-hook-form + yup (`@hookform/resolvers`).

## OpenSpec

Spec-driven development via the OpenSpec CLI (v1.16.0, `spec-driven` schema, `openspec/` directory):

- The operating loop for every change lives in [docs/openspec-workflow.md](docs/openspec-workflow.md) — follow it for any non-trivial change.
- The queue of pending work is [openspec/backlog.md](openspec/backlog.md); at most one `In Progress` row at a time.
- Plan before code: proposal, spec deltas, design and tasks are written and validated before implementation.
- No commit without explicit user approval — propose a message, wait, then commit. Never push, merge or open a PR unless asked.
- Commit scopes follow the workflow's list (`ui`, `state`, `routing`, `auth`, `admin`, `api`, `styles`, `docs`); `openspec` is not a scope.

## Known quirks

- Two date libraries: `moment` (formatting, see `DATE_FORMAT`) and `date-fns`. Prefer date-fns for new code, do not extend moment usage.
- `react-date-range` is an alpha version (`2.0.0-alpha.4`) — be careful when upgrading React.
- `src/data/hotelPhotos.tsx` is a .tsx file because it contains JSX image placeholders.
- Existing code comments are written in Russian; write new comments in English.
