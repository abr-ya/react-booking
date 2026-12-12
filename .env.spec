# Copy these keys into a local .env (the file is git-ignored).

# Relative API base: the SPA calls its own origin, and the hosting layer proxies /api/*.
# Optional — the code falls back to /api/ when it is unset.
VITE_API_URL=/api/

# Backend origin for the dev proxy (no /api suffix). Required by `npm run dev`.
VITE_DEV_API_TARGET=http://31.187.73.201:8800
