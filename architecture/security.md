# Security model

The baseline is in `guides/security.md`.

- **Authorization lives in `server/`:**
  - every query/mutation gets the session (`auth()`), checks the permission and scopes by the
    user/tenant;
  - the middleware redirects are a convenience, **not** a check (they can be bypassed);
  - the layouts don't protect the pages on their own — check in the data layer.
- **Server Actions:**
  - treat as public endpoints;
  - validate with zod;
  - check the session and the permission;
  - rate-limit the sensitive ones (sign-in, invites);
  - Next.js checks the Origin for the actions — keep `serverActions.allowedOrigins` tight.
- **Data exposure:**
  - only DTOs cross into client components (`taint` APIs for the sensitive objects when
    available);
  - `server-only` on every `server/` module;
  - only `NEXT_PUBLIC_*` is public — never put secrets there.
- **Redirects:** `safeRedirectPath` for any user-controlled destination.
- **Headers** (`next.config` `headers()`): CSP with nonces (middleware-generated), HSTS,
  `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'`.
- **Route handlers** (`app/api`): the webhooks verify the signatures; the public API uses the
  API keys; the same zod validation.
- **Dependencies:** Renovate; `pnpm audit` in CI; keep Next.js patched (security releases).
