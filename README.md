# React Hotel Booking App

A hotel search & booking SPA: React 18 + TypeScript + Vite + Redux Toolkit.
A public part (search, hotel page, login/register) plus an admin part (hotel list, hotel creation). Data comes from an external REST API.

## Quick start

```bash
npm install
cp .env.spec .env   # VITE_API_URL=/api/ + VITE_DEV_API_TARGET
npm run dev
```

Requests to `/api/*` are proxied to `VITE_DEV_API_TARGET` by `vite.config.ts`; `npm run dev` fails fast if that variable is missing. `VITE_API_URL` is optional — it defaults to `/api/`.

## Scripts

| Command           | Description                                        |
| ---------------- | --------------------------------------------------- |
| `npm run dev`    | Vite dev server                                    |
| `npm run build`  | type check (`tsc`) + production build              |
| `npm run lint`   | ESLint (errors only)                               |
| `npm run fix`    | ESLint with auto-fixes                             |
| `npm run preview`| local preview of `dist`                            |

On Netlify the build command is `sed -i "s|API_BOOKING_STRING|${API_BOOKING_URL}|g" netlify.toml && npm run build`: the `/api/*` proxy target comes from the `API_BOOKING_URL` ENV variable, so no `.env` is generated for deploys.

## Stack

React 18 · TypeScript · Vite · Redux Toolkit · react-router-dom v6 · react-hook-form + yup · axios · CSS Modules / SCSS

## Documentation for contributors and AI agents

Project structure, conventions and workflows — see [AGENTS.md](AGENTS.md). Specs and changes are managed via OpenSpec: the work queue lives in [openspec/backlog.md](openspec/backlog.md), the operating loop — in [docs/openspec-workflow.md](docs/openspec-workflow.md).
