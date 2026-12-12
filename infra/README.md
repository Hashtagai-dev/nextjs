# infra/

General rules are in `guides/deploy.md`.

- **Vercel:** preview per PR; environment variables per environment; the cron jobs via
  `vercel.json`; the database in the same region as the functions.
- **Docker:** `output: 'standalone'` → a multi-stage image (`node:22-slim`, non-root) running
  `node server.js`; the static assets and `public/` copied; behind a reverse proxy with
  compression; a shared cache handler (Redis) when running several replicas.
- **Env:** validated at boot with zod (`src/env.ts`); `.env.example` with every key.
- **CI:**
  1. Install.
  2. Lint + typecheck.
  3. Vitest.
  4. `next build`.
  5. Playwright against `next start`.
  6. Lighthouse CI on the key pages.
- **Migrations** (if any) as a release step, not on every request.
