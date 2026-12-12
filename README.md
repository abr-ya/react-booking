# React Hotel Booking App

A hotel search & booking SPA: React 18 + TypeScript + Vite + Redux Toolkit.
A public part (search, hotel page, login/register) plus an admin part (hotel list, hotel creation). Data comes from an external REST API.

## Quick start

```bash
npm install
echo "VITE_API_URL=<your API url>" > .env
npm run dev
```

## Scripts

| Command           | Description                                        |
| ---------------- | --------------------------------------------------- |
| `npm run dev`    | Vite dev server                                    |
| `npm run build`  | type check (`tsc`) + production build              |
| `npm run build-n`| Netlify build (generates `.env` via `nenv.js`)     |
| `npm run lint`   | ESLint (errors only)                               |
| `npm run fix`    | ESLint with auto-fixes                             |
| `npm run preview`| local preview of `dist`                            |

## Stack

React 18 · TypeScript · Vite · Redux Toolkit · react-router-dom v6 · react-hook-form + yup · axios · CSS Modules / SCSS

## Documentation for contributors and AI agents

Project structure, conventions and workflows — see [AGENTS.md](AGENTS.md). Specs and changes are managed via OpenSpec: the work queue lives in [openspec/backlog.md](openspec/backlog.md), the operating loop — in [docs/openspec-workflow.md](docs/openspec-workflow.md).
