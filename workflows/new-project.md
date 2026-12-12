# Workflow: new project from this Blueprint

1. **Questionnaire** (`start/questionnaire.md`). Record the answers in
   `specs/000-foundation/spec.md`.
2. **Foundation:**
   - Pick the stack (`start/stack.md`).
   - Scaffold with the official generators.
   - Copy the skeleton READMEs (skill `folder-readmes`).
   - Set up lint, format, tests and CI.
3. **Content and fixtures:** realistic sample content for every screen.
4. **Slices, in order.** Each one is a spec, then tasks, then verification (`start/spec-driven.md`):
   1. Workspace: Next.js, Tailwind v4 tokens, shadcn/ui init, lint, Vitest, Playwright, CI.
   2. Layouts: marketing, auth, app shell; not-found and error pages.
   3. Auth + middleware + safe redirects; server/ data access layer with session checks.
   4. First feature: list (searchParams state, Suspense skeleton), detail, create/edit with Server Actions and field errors.
   5. Caching with tags + revalidation; optimistic UI.
   6. Marketing pages static, metadata, sitemap, OG images.
   7. i18n and dark mode.
   8. Observability (instrumentation.ts), performance budget, deploy.
5. **Verify each slice:**
   - lint, test, build;
   - open every screen in its four states;
   - check it on a phone, in dark mode and with the keyboard only.
6. Then `launch-checklist.md`.
