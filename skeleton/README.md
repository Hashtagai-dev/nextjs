# skeleton/

The folder tree of the **project you will create**, with the README of each folder at the same
path (`skeleton/src/server/README.md` → `src/server/README.md`). `PROJECT_README.md` becomes the
root `README.md`. Skill: `folder-readmes`.

The default stack is shown. For other stacks, keep the same folders and rules
(`start/stack.md` maps them).

```
<project>/
├── README.md                    ← PROJECT_README.md
├── src/
│   ├── app/
│   │   ├── (marketing)/         public pages: landing, pricing, blog (static)
│   │   ├── (auth)/              sign-in, sign-up
│   │   ├── (app)/               signed-in area: layout with shell
│   │   │   ├── dashboard/
│   │   │   ├── projects/        page.tsx · loading.tsx · error.tsx · [id]/ · actions.ts
│   │   │   └── settings/
│   │   ├── api/                 route handlers (webhooks, public API) only
│   │   ├── layout.tsx  not-found.tsx  global-error.tsx  sitemap.ts  robots.ts
│   ├── components/
│   │   ├── ui/                  shadcn/ui primitives (owned, editable)
│   │   └── layout/              shell, sidebar, header, page-header
│   ├── features/
│   │   └── <domain>/            components/ (server + client) · schemas.ts · hooks/
│   ├── server/                  data access layer: auth, db, queries, mutations (server-only)
│   ├── lib/                     pure utils (cn, format, safe-redirect, cache-tags, action-result)
│   ├── i18n/  styles/
│   └── middleware.ts            coarse auth redirects, locale
├── drizzle/                     migrations (if the app owns a database)
├── e2e/
├── infra/
└── specs/
```
