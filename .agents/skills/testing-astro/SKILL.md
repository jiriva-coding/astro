---
name: testing-astro
description: Test the Astro project end-to-end. Use when verifying pages, error handling, or API routes.
---

# Testing the Astro Project

## Prerequisites
- Node.js >= 22.12.0
- Run `npm install` in the project root

## Devin Secrets Needed
None — this is a static Astro site with no authentication.

## Starting the Dev Server
```bash
cd /home/ubuntu/repos/astro && npm run dev
```
The server starts at `http://localhost:4321` (or next available port if 4321 is in use).

## Key Pages to Test

| Route | Purpose | Expected Behavior |
|-------|---------|-------------------|
| `/` | Home page | Shows "My Astro Site" heading |
| `/data` | Data fetching with error handling | Fetches posts from jsonplaceholder API; shows error layout on failure |
| `/api/health` | API endpoint | Returns JSON `{"status":"ok","timestamp":"..."}` |
| `/nonexistent` | 404 error page | Shows custom 404 with "Go back home" link |
| `/500` | 500 error page (build-only) | Custom server error page; only served in production |

## Testing Error Handling

1. **404 page**: Navigate to any non-existent route. Verify it shows the custom 404 layout (heading "404", message, and "Go back home" link).
2. **Data fetching**: Navigate to `/data`. If jsonplaceholder is reachable, posts display. If network fails, the ErrorLayout renders with the error message instead of a blank page.
3. **API endpoint**: Navigate to `/api/health`. Should return valid JSON with `status` and `timestamp` fields.

## Build Verification
```bash
npm run build    # Should complete with 0 errors
npx astro check  # Type-checks all .astro and .ts files
```

## Tips
- The 500.astro page cannot be triggered in dev mode (Astro shows its own error overlay). Verify it builds correctly via `npm run build`.
- If port 4321 is taken, Astro auto-increments (4322, 4323, etc.) — check the terminal output for the actual URL.
- The `astro check` command may prompt to install `@astrojs/check` and `typescript` on first run — accept the prompt.
