# 001: Structure and boundaries

**Status:** accepted

- **Route groups:**
  - `(marketing)` static;
  - `(auth)`;
  - `(app)` with the shell layout.
  Each segment folder holds `page.tsx`, `loading.tsx`, `error.tsx` (client), `not-found.tsx`
  where useful, and the `actions.ts` for its mutations.
- **Domain code** in `features/<domain>/`:
  - `components/` (server by default; the client ones named `*.client.tsx` for clarity);
  - `schemas.ts` (zod, shared by the forms and the actions);
  - `hooks/` (client).
  The route files compose them.
- **`server/`:**
  - `auth.ts` (session helpers);
  - `db/` (client, schema);
  - `<domain>/queries.ts` and `<domain>/mutations.ts`;
  - everything starts with `import 'server-only'`.
- **Boundaries** (ESLint `no-restricted-imports` / boundaries plugin):
  - the client files can't import `server/`;
  - `features/a` can't import `features/b`;
  - `components/ui` imports nothing app-specific.
- **Client components:** small leaves (a form, a menu, a toggle) receiving the serializable
  props; the composition passes server components as `children` into the client wrappers when
  needed.
