# Develop and verify a change

Read the affected source and `package.json` first. The script definitions and
lockfile are the source of truth for tools and versions.

## UI and validation

- Compose static pages in Astro and interactive widgets in React. Choose each
  hydration directive explicitly and test that the intended interaction works.
- Reuse shadcn primitives in `src/components/ui/` and `cn()` from
  `src/lib/utils.ts` for conditional React classes. Astro also supports `class:list`.
- Reuse tokens from `src/styles/global.css`. Prefer Tailwind utilities;
  scoped Astro CSS is appropriate for component-specific styling. Use dynamic
  inline values only when the value is genuinely runtime-dependent.
- Keep semantic HTML, labels, keyboard access, focus, contrast and reduced-motion
  behavior in scope. Static markup does not need React just to reuse a style.
- Use strict TypeScript and `unknown` plus narrowing for untrusted input. Zod
  validates boundaries; infer types from schemas where it avoids drift. Use
  `astro/zod` for Astro-owned schema APIs and installed `zod` for standalone code.
- Keep copy near its owner; extract shared messages or translations when reused
  or localized. A text-map layer is not required for every heading.

## Checks

| Command                | Evidence                            |
| ---------------------- | ----------------------------------- |
| `pnpm typecheck`       | Astro and TypeScript diagnostics    |
| `pnpm lint`            | Repository lint rules               |
| `pnpm test`            | Deterministic Vitest suite          |
| `pnpm build`           | Astro compilation and static output |
| `pnpm build-storybook` | React component story compilation   |
| `pnpm storybook`       | Interactive React UI workbench      |

For behavior changes, add a focused regression test and observe it fail before
the fix when a meaningful deterministic test is available. Rerun it after the
change, then run the relevant full checks above. Run formatting before final
checks; keep formatting limited to modified files.

Use Vitest for pure functions, schemas and services; Testing Library for React
interaction. Colocate tests and React stories with the component. Storybook's
React renderer covers React components, not `.astro` pages or hydration.
Add stories for meaningful states such as default, disabled, loading and error
when the component supports them; do not invent behavior just to fill a matrix.

A passing build or story build does not prove page semantics, keyboard behavior,
hydration or server authorization. For page changes, inspect the rendered result
with a browser when available. For a runtime feature, verify its actual request
and error paths with the chosen adapter. Report those checks as pending when
no browser or server environment was exercised.
