---
name: add-feature
description: Add a feature to the Next.js app (e.g. invoices, customers, reports) - route segment with loading/error/not-found, server/ queries and mutations with session checks and DTOs, Server Actions with zod and ActionResult, cache tags and revalidation, client leaves for interaction, searchParams list state, tests.
---

# Add a feature

1. **Spec** in `specs/<n>-<feature>/spec.md`: the screens, the data, the actions, who can do
   what.
2. **Server:** `src/server/<feature>/queries.ts` + `mutations.ts` + `dto.ts`, each starting with
   `import 'server-only'`; every function takes the session and checks the permission; the
   reads tagged (`cache-tags.ts`).
3. **Schemas:** `features/<feature>/schemas.ts` (zod) used by the forms and the actions.
4. **Route segment** `app/(app)/<feature>/`: `page.tsx` (parse `searchParams`, call the
   queries, compose), `loading.tsx` (a layout-shaped skeleton), `error.tsx`, `[id]/`,
   `actions.ts`.
5. **Actions:** `parseForm` → `requireSession` → the mutation → `revalidateTag` for every tag
   from `tagsToRevalidate` → `ActionResult` (add the new mutation types to the exhaustive map).
6. **Components:** server by default in `features/<feature>/components/`; the client leaves for
   the forms/menus (`useActionState`, `useOptimistic`); shadcn/ui primitives; the tokens only.
7. **Tests:** call the actions directly with bad input and another user's session; Playwright
   journey for the main flow.
