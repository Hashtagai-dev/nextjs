# infra/

- `Dockerfile`: multi-stage, `output: 'standalone'`, Node 22 slim, non-root.
- `.env.example`: every key, no values; validated by `src/env.ts`.
- `.github/workflows/ci.yml`: lint, typecheck, Vitest, build, Playwright, Lighthouse CI.

**Rule:** no secrets in this folder.
