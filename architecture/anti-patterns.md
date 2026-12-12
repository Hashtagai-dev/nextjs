# Anti-patterns

| Don't | Why it breaks | Do instead |
|---|---|---|
| `'use client'` at the top of a page | Everything becomes client JS; data fetched in effects | Server page; client leaves only |
| Database calls in components | Auth checks get forgotten; secrets near the client | `server/` data access layer with session checks |
| Trusting that only your form calls an action | Actions are public POST endpoints | zod + auth inside every action |
| `revalidatePath('/')` after every change | Throws away the whole cache | Exact tags (`cache-tags.ts`) |
| Returning whole DB rows to client components | Leaks fields (emails, hashes) into the HTML payload | DTOs with only what the UI shows |
| One `loading.tsx` spinner for the app | The whole page blanks | Segment `loading.tsx` + inner `<Suspense>` with layout-shaped skeletons |
| `redirect(searchParams.next)` | Open redirect | `safeRedirectPath` (`safe-redirect.ts`) |
| `useEffect` to fetch on mount | Waterfalls, no SSR | Fetch in the Server Component, pass data down |
| Filters in `useState` | Lost on refresh/share | `searchParams` |
| A `utils.ts` junk drawer | Unclear ownership | Named modules in `lib/` |
