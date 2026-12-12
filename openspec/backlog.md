# Backlog

The queue of pending work. Every OpenSpec change starts here: pick the next
row, confirm the lowest unused ID for its prefix (`feature-`, `bug-`, `debt-`,
`refactor-`, `research-`, `ops-`), and follow
[docs/openspec-workflow.md](../docs/openspec-workflow.md).

Rules:

- One row = one change = one branch; at most one `In Progress` row at a time.
- Use `debt-` for known gaps without a published requirement; promote a row to
  `bug-` if a spec later makes the behavior a requirement violation.
- IDs are per-prefix counters; never reuse the ID of a `Done` row.
- When a row moves to `In Progress`, point its Change column at the change
  directory (`changes/<change-id>/`).

| ID | Title | Notes | Status | Change |
| --- | --- | --- | --- | --- |
| debt-001 | Move runtime packages to `dependencies` | `react-date-range`, `date-fns` and the `@fortawesome/*` packages are imported in `src/` but sit in `devDependencies` | Backlog | — |
| debt-002 | Update in-range dependencies | `npm update` bumps: `@reduxjs/toolkit` 2.2→2.16, `axios` 1.6→1.22, `react`/`react-dom` 18.2→18.3, `react-hook-form` 7.50→7.93, `sass`, `prettier`, `eslint-plugin-*` | Backlog | — |
| refactor-001 | Replace `moment` with `date-fns` | `moment` is in maintenance mode; only date formatting (`DATE_FORMAT`) uses it today | Backlog | — |
| research-001 | Plan major dependency upgrades | React 19 + `react-router-dom` 7, Vite 8, ESLint 9 flat config (`.eslintrc` migration), TypeScript 7; the `react-date-range` alpha is the main React 19 risk | Backlog | — |
