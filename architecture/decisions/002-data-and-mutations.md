# 002: Data and mutations

**Status:** accepted

- **Reads:**
  - in the Server Components via `server/<domain>/queries.ts`;
  - in parallel (`Promise.all`) or streamed (pass the promise to a child under `<Suspense>`,
    `use()` in a client child);
  - the list state from `searchParams` (parsed with zod, defaults, allowlists).
- **Mutations:** Server Actions in the segment's `actions.ts`:
  1. `parseForm(schema, formData)` → the field errors (`examples/action-result.ts`);
  2. `const session = await requireSession()`;
  3. the permission check;
  4. the `server/` mutation;
  5. `revalidateTag(...)` for `tagsToRevalidate(mutation)` (`examples/cache-tags.ts`);
  6. return `ActionResult` (or `redirect()` after a create).
- **Forms:**
  - `useActionState(action, idle)` → render the field errors and keep `values`;
  - `useFormStatus` for the pending buttons;
  - progressive enhancement (they work before the hydration).
- **Optimistic UI:** `useOptimistic` for the toggles/renames; the server result replaces it;
  on error the original state returns and a toast explains.
- **Route handlers** only for the webhooks, the public API, the file downloads, the OG images.
