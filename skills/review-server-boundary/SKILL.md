---
name: review-server-boundary
description: Review a Next.js change for server/client boundary problems - 'use client' placement, server-only imports, data leaking into client props, Server Actions missing validation or auth, cache tags not revalidated, secrets in NEXT_PUBLIC variables, and unsafe redirects.
---

# Review the server/client boundary

1. **`'use client'`:** only on the leaves; no page/layout; a client file doesn't import
   `server/` or the db (the build will also fail with `server-only`).
2. **Props into client components:** only the DTO fields the UI needs; no tokens, emails of
   other users, internal ids that aren't needed.
3. **Server Actions:** zod parse, `requireSession`, the permission check, the rate limit if
   sensitive; return `ActionResult`; no thrown errors with the internal messages.
4. **Caching:** the new reads tagged; the new mutations listed in `tagsToRevalidate`; no
   per-user data in the shared caches.
5. **Env:** no secrets in `NEXT_PUBLIC_*`; the new keys in `src/env.ts` and `.env.example`.
6. **Redirects:** any user-controlled target goes through `safeRedirectPath`.
7. **UX:** the new segments have `loading.tsx`/`error.tsx`; the skeletons match the layout.
