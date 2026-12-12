# 003: Caching and rendering

**Status:** accepted

- **Marketing pages:** static (built once, `revalidate` for the content updates or on-demand
  from the CMS webhook).
- **App pages:** dynamic per user (they read the cookies); the expensive shared reads cached
  with tags (`'use cache'` + `cacheTag`, or `unstable_cache`/`fetch` `next.tags` depending on
  the version).
- **Tags:** named by entity (`project:<id>`, `team:<id>:projects`) in one module
  (`examples/cache-tags.ts`); `tagsToRevalidate` is exhaustive over the mutation types (the
  compiler fails if one is missing).
- **Per-user data** is never put in a shared cache without the user in the key.
- **Images:** `next/image` with the sizes; **fonts:** `next/font` (self-hosted, no layout shift).
- **Partial prerendering** (when enabled): the static shell + the dynamic holes behind
  Suspense.
