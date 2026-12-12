# api-proxying Specification

## Purpose

The SPA reaches the backend API through its own origin under the `/api/` base path, with the real backend address supplied by the hosting environment instead of the repository.

## Requirements

### Requirement: Same-origin API base path
The client SHALL send every API request to its own origin under the `/api/` base path, and the repository SHALL NOT contain the production backend address.

#### Scenario: API request path in the browser
- **WHEN** any authenticated or public API call is made from the running SPA
- **THEN** the request URL starts with `/api/` on the site's own origin, and no absolute backend URL appears in the client bundle

### Requirement: Production proxy configuration
The production hosting layer SHALL proxy `/api/*` requests to the backend address configured in the hosting environment, and the SPA route fallback SHALL still serve `index.html` for all non-API paths.

#### Scenario: Backend address comes from the hosting environment
- **WHEN** a production build runs
- **THEN** the `/api/*` proxy target is taken from the hosting environment variable (`API_BOOKING_URL`) and is not stored in the repository

#### Scenario: API request is proxied in production
- **WHEN** a browser requests `/api/hotels?...` on the deployed site
- **THEN** the hosting layer forwards the request to the configured backend with the `/api` prefix preserved and returns the backend response with status 200

#### Scenario: Non-API route fallback
- **WHEN** a browser opens any non-API path on the deployed site
- **THEN** the SPA's `index.html` is served with status 200

### Requirement: Development proxy
The local dev server SHALL proxy `/api/*` requests to a locally configurable backend target, so the SPA behaves the same way in development as in production.

#### Scenario: API request in local development
- **WHEN** the dev server is running and the SPA makes an `/api/` request
- **THEN** the request is forwarded to the configured local backend target and the response is returned to the browser without CORS involvement
