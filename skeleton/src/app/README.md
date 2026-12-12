# app/

Routes only. Route groups: `(marketing)` static, `(auth)`, `(app)` signed-in with the shell.
Each segment: `page.tsx`, `loading.tsx`, `error.tsx`, optional `not-found.tsx`, `actions.ts`.

**Rules:** route files compose `features/` components and call `server/`; no database calls,
no business rules; `'use client'` never on pages or layouts. `app/api/` is for webhooks and
the public API only.
