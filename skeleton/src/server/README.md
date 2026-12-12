# server/

The data access layer. Every file starts with `import 'server-only'`.

- `auth.ts`: `auth()`, `requireSession()`, `requireRole()`.
- `db/`: Drizzle client and schema (if the app owns a database).
- `<domain>/queries.ts`, `mutations.ts`, `dto.ts`: every function takes the session, checks
  permissions, scopes by user/tenant, and returns DTOs. Reads are tagged; see `lib/cache-tags.ts`.
