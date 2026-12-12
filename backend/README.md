# backend/

**Read when:** writing `server/` code, Server Actions or route handlers.

```
src/server/
├── auth.ts             auth(), requireSession(), requireRole()
├── db/                 client.ts, schema.ts (Drizzle)
└── <domain>/
    ├── queries.ts      getProjects(session, query), getProject(session, id) → DTOs, tagged cache
    ├── mutations.ts    createProject(session, input) … (permission checks inside)
    └── dto.ts          what crosses into components
src/app/(app)/<segment>/actions.ts   Server Actions: parse → auth → mutation → revalidate → ActionResult
src/lib/                             action-result.ts, cache-tags.ts, safe-redirect.ts
```

## Examples (the hard parts; type-checked and tested)

| File | Shows |
|---|---|
| `examples/action-result.ts` | One `ActionResult` shape; FormData → zod with checkboxes, numbers and repeated keys; per-field errors; typed values echoed back without passwords |
| `examples/cache-tags.ts` | Tag names in one place; an exhaustive mutation → tags map (the compiler catches a missing case) |
| `examples/safe-redirect.ts` | `?next=` without open redirects: protocol-relative, backslash, encoded and control-character tricks rejected; encoded paths preserved |
