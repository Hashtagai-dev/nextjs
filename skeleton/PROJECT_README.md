# <Product name>

<One sentence: what this app lets which users do.>

## Run locally

```bash
pnpm install
cp .env.example .env.local     # fill AUTH_SECRET, DATABASE_URL (if any)
pnpm db:migrate               # only if the app owns a database
pnpm dev                       # http://localhost:3000
```

## Map

| Folder | What it is |
|---|---|
| `src/app` | Routes (App Router) |
| `src/components` | UI primitives and layout |
| `src/features` | Domain components and schemas |
| `src/server` | Data access layer (server-only) |
| `src/lib` | Pure utilities |
| `e2e/` | Playwright journeys |
| `specs/` | What we build and why |

Each folder has its own README. Read it before changing that folder.

## Rules

- Server Components by default.
- Data only through src/server.
- Server Actions validate and authorize.
- Tagged reads, exact revalidation.
- Loading, error, not-found per segment.
- Features never import features.
- Pages compose components. Every screen has loading, empty, error and content states.
