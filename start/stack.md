# Stack: what can be used, and when

## Default: Next.js 15+ App Router + React 19 + Tailwind v4 + shadcn/ui

| Part | Choice | Notes |
|---|---|---|
| Framework | **Next.js 15+**, App Router, Turbopack | `typedRoutes`, `reactCompiler` when stable in your version |
| UI | **shadcn/ui** (Radix primitives, owned code) on **Tailwind CSS v4** tokens; `lucide-react` icons | |
| Forms | Server Actions + `useActionState` + **zod**; React Hook Form only for very dynamic client forms | |
| Data | **Drizzle ORM** + PostgreSQL (when the app owns data) inside `server/` | Or fetch your API from `server/` |
| Auth | **Auth.js v5** or **Better Auth** (sessions in the database) | Or your API's session cookie |
| i18n | **next-intl** | |
| Tests | **Vitest** + Testing Library; **Playwright** e2e | |
| Observability | `instrumentation.ts` + OpenTelemetry / Sentry | |

## Other options

| Option | When |
|---|---|
| tRPC / oRPC | Many client-side mutations with end-to-end types |
| TanStack Query on the client | Highly interactive client views (polling, infinite lists) |
| Payload / Sanity | Content-managed marketing pages |

## Not recommended

| Option | Why |
|---|---|
| `'use client'` on pages/layouts | Ships everything to the browser; loses streaming and server data |
| Pages Router for new apps | App Router is the current model |
| Calling your own `/api` routes from Server Components | Extra hop; call `server/` functions directly |
| Secrets in `NEXT_PUBLIC_*` | They ship to the browser |
