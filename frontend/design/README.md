# Design

The tokens and general rules are in `guides/frontend.md`. This starter's specifics:

- **Tokens:** shadcn/ui CSS variables (`--background`, `--foreground`, `--primary`, `--muted`,
  `--destructive`, `--radius`…) in `globals.css` with Tailwind v4 `@theme inline`; a `.dark`
  class via `next-themes` (no flash: the script in `<head>`).
- **Neutral base + one primary**, so a brand is a token change.
- **Typography:** `next/font` (Geist or Inter) + a mono; the type scale in the tokens.
- **Motion:** 150–200 ms; `prefers-reduced-motion` respected.
- **Focus:** a visible ring on everything interactive (the shadcn defaults kept).
- **Skeletons:** the same boxes and line counts as the final content; no shimmer when the
  reduced motion is set.
