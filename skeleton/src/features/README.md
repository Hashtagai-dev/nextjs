# features/

One folder per domain: `components/` (server by default, client ones as `*.client.tsx`),
`schemas.ts` (zod), `hooks/` (client). Starts with `projects/` as the example to copy.

**Rule:** a feature never imports another feature. How to add one: the skill `add-feature`.
