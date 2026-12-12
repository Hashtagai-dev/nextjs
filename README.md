# Blueprint: nextjs

A clean starting point for a full-stack product on Next.js:
- **App Router** with **Server Components by default**; client components only for
  interactivity (`'use client'` at the leaves);
- a **server-only data access layer** (`server/`) that checks auth and returns DTOs — pages
  never query the database directly;
- **Server Actions** for mutations with **zod** validation and one result shape for forms
  (`useActionState`), field errors, pending states, optimistic UI (`useOptimistic`);
- **caching:** tagged reads and exact `revalidateTag` per mutation; dynamic where it must be;
- **streaming:** `loading.tsx` and `<Suspense>` boundaries with skeletons in the final layout;
  `error.tsx` and `not-found.tsx` per segment;
- **auth** (Auth.js / Better Auth / your API), middleware for coarse redirects, **safe `?next=`
  redirects**;
- **UI:** shadcn/ui components on Tailwind v4 tokens, dark mode, accessible;
- **i18n** (next-intl), metadata/SEO, images and fonts optimized, **tests** and deploy
  (Vercel or Docker standalone).

> **You are the agent.** Read `start/how-to-work.md` once. It says how to read this Blueprint
> without wasting tokens, what you may decide alone and how to verify.

## Start here

| The request is… | Read, in this order |
|---|---|
| **A new Next.js app** | `start/questionnaire.md` (ask) → `start/spec-driven.md` → `start/stack.md` → `architecture/` → `skeleton/README.md` → `frontend/` → `backend/` |
| Server vs client components, structure | `architecture/decisions/001-structure.md` |
| Mutations and forms | `architecture/decisions/002-data-and-mutations.md` → `backend/examples/action-result.ts` |
| Caching and revalidation | `architecture/decisions/003-caching.md` → `backend/examples/cache-tags.ts` |
| Loading states | `frontend/pages.md` → `guides/ui-states.md` |
| Auth and redirects | `architecture/security.md` → `backend/examples/safe-redirect.ts` |

Always read `architecture/overview.md` and `architecture/anti-patterns.md` first.

## Map

```
nextjs/
├── start/          how to work · questionnaire · stack choices · spec-driven process
├── architecture/   overview · anti-patterns · security · references · decisions/
├── frontend/       screens · design
├── backend/        server/ data access layer · Server Actions · examples of the hard parts
├── infra/          build, environments, deploy
├── skeleton/       the folder tree of the project you will create, with a README per folder
├── guides/         shared engineering guides (UI states, data fetching, components…)
├── skills/         tasks the agent can run (installed into .claude/skills)
└── workflows/      new project · launch checklist
```

## Non-negotiable rules

1. **Server Components by default;** `'use client'` only on the small interactive leaves, never on layouts or pages.
2. **All data access goes through `server/`** (`import 'server-only'`), which checks the session and returns DTOs; no database calls in components.
3. **Every Server Action is a public endpoint:** validate input with zod, check auth and permissions inside the action, return an `ActionResult`.
4. **Every cached read has a tag; every mutation revalidates exactly the tags it affects.**
5. **Every route segment has loading, error and not-found UI;** skeletons match the final layout.
6. **Pages compose components;** features never import other features.
7. **Every screen has loading, empty, error and content states** (`guides/ui-states.md`).
8. **Componentize every screen and write human-readable code** (`guides/components.md`):
   - a page composes;
   - repeated items and named UI concepts are components;
   - full names, small functions, no clever one-liners.
9. **If no stack is requested**, use the defaults in `start/stack.md`.
