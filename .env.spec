# Relative API base: the SPA calls its own origin, the hosting layer proxies
# /api/* to the backend (Netlify in production, the Vite dev server locally).
VITE_API_URL=/api/

# Origin of the backend for the dev proxy only (no /api suffix — the path is
# forwarded as-is). Required for `npm run dev`; ignored in production builds.
VITE_DEV_API_TARGET=http://31.187.73.201:8800
