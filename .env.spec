# Relative API base: the SPA calls its own origin, the hosting layer proxies
# /api/* to the backend (Netlify in production, the Vite dev server locally).
VITE_API_URL=/api/
