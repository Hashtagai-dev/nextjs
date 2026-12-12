# Launch checklist

- [ ] Core Web Vitals green on the main pages (LCP < 2.5 s, INP < 200 ms, CLS < 0.1).
- [ ] No client component imports `server/`; `server-only` enforced; no secrets in the client bundle (checked).
- [ ] Every Server Action validates input and checks permissions (tests call them directly with bad input and other users).
- [ ] Every segment shows skeleton, error and not-found UI (Playwright screenshots).
- [ ] Open redirect tests pass for `?next=`.
- [ ] Mutations update the UI without a manual refresh (revalidation verified).
- [ ] Every screen has loading, empty, error and content states. Keyboard and contrast are
      checked.
- [ ] Uptime check on the production URL; the deploy can be rolled back to the previous build.
- [ ] `guides/security.md` release checklist is done.
