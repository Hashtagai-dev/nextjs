# Screens (starter)

Every screen lists its components (`guides/components.md`) and its states.

| Route | Components | Loading | Empty | Error |
|---|---|---|---|---|
| `/` (marketing) | `SiteHeader`, `Hero`, `FeatureGrid`, `PricingTable`, `Testimonials`, `CtaBanner`, `SiteFooter` | Static | — | — |
| `/sign-in` · `/sign-up` | `AuthCard`, `SignInForm` (client; `useActionState`), `OAuthButtons`, `FormMessage` | Pending button | — | Field errors; "Too many attempts" |
| `/dashboard` | `PageHeader`, `StatCards` (async server, own Suspense), `RecentActivity` (own Suspense), `QuickActions` | Per-section skeletons | Welcome state | Segment `error.tsx` with retry |
| `/projects` | `PageHeader`, `ProjectFilters` (client, updates `searchParams`), `ProjectTable` (server) → `ProjectRow`, `Pagination` (links), `NewProjectButton` | `loading.tsx` table skeleton; filter changes keep old rows with `useTransition` pending | "No projects yet" with create; "No results" with clear filters | `error.tsx` |
| `/projects/[id]` | `ProjectHeader` (`RenameForm` client with `useOptimistic`), `ProjectDetails`, `MembersList` (Suspense), `DeleteProjectDialog` | Skeleton | — | `not-found.tsx` for missing/forbidden |
| `/projects/new` | `ProjectForm` (client; field errors; values kept) | — | — | Field errors |
| `/settings/*` | `SettingsNav`, `ProfileForm`, `AppearanceForm` (theme, language), `DangerZone` | Skeleton | — | Inline |
| `not-found` · `global-error` | `NotFound`, `GlobalError` | — | — | — |
