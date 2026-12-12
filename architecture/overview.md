# Overview

```
 request ─► middleware (locale, coarse auth redirect) ─► app/<segment>/layout + page (Server Components)
                                                         │   ├─ server/ queries (session check → DTO) ─► db / API   [tagged cache]
                                                         │   └─ <Suspense fallback={<Skeleton/>}> streams slow parts
 browser ─► client leaf (form, menu) ─► Server Action (actions.ts: zod → auth → server/ mutation → revalidateTag) ─► ActionResult
```

## Layers

| Layer | Does | Doesn't |
|---|---|---|
| **`app/` route files** | Read params/searchParams, call `server/` queries, compose feature components, Suspense boundaries | Query the database, hold business rules |
| **`features/<domain>/components`** | Server components for display; small client components for interaction | Import `server/` from client files |
| **`app/**/actions.ts`** | Server Actions: parse form → `server/` mutation → revalidate → `ActionResult` | Skip validation or auth |
| **`server/`** | Session, authorization, queries and mutations, DTO mapping (`import 'server-only'`) | Know about React |
| **`components/ui`** | shadcn/ui primitives | Domain logic |
| **`lib/`** | Pure helpers usable on both sides | Secrets, I/O |
