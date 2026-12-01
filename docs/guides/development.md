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

## Deterministic enforcement and delivery

`pnpm check` runs the same required checks locally, in `pre-push`, and in PR CI:
`format:check`, lint, Astro/TypeScript diagnostics, then Vitest. It stops on the
first failure. `format:check` is read-only; use formatting only on files you own.
PR CI additionally runs `test:smoke` (build plus static-output assertions) and
`build-storybook`. Builds do not substitute for interaction or accessibility tests.
CI uses `pull_request` with read-only repository permissions, no deployment,
no account tokens, and no persisted checkout credentials. Workflow installation
and CI execution are not proof that the workflow has run on GitHub.

Local Husky enforcement requires installed dependencies and active Git hooks:

- `pre-commit`: branch convention, staged-file formatting/lint fixes, typecheck.
- `commit-msg`: Conventional Commit header (at most 100 characters), no
  `Co-Authored-By` or AI attribution, then the installed Commitlint binary.
- `pre-push`: branch convention and `pnpm check`. No push is performed by checks.

Branch names use a Conventional Commit type and lowercase slug, for example
`fix/button-focus` or `chore/astro-upgrade-and-tooling`. Git-hook bypasses remain
possible; CI runs independently and repository branch protection must be enabled
by a maintainer to require the job. These scripts do not configure protection.

The PR judge is testable entirely offline:

```sh
node scripts/verify-pr-conventions.mjs \
  --branch fix/button-focus --commit-file /path/to/commit-message.txt \
  --body /path/to/pr-body.md
```

Use the complete commit message, not only its first line. The PR body requires
nonempty `## Linked Issue`, `## PR Type`, `## Summary`, `## Changes`, and
`## Test Plan` sections. State the linked issue (or explain why none applies).
CI passes its local event JSON using `--event "$GITHUB_EVENT_PATH"` instead of
`--branch`/`--body`, and checks the head commit message. It does not inspect every
commit or validate the linked issue against GitHub.

### Runtime hook boundaries

Claude Code's `.claude/settings.json` binds Node hooks to matching native
Read/Edit/Write/MultiEdit/Bash tool events. The guards protect secrets, generated
primitives/configuration, barrel files, and recognized dangerous Git commands.
Malformed guard input is blocked with a diagnostic rather than silently allowed.
These are tool-event guardrails, not a sandbox: arbitrary shell programs,
indirection, or another provider are not comprehensively intercepted.

The Claude PostToolUse hook formats only the edited file within the project and
runs ESLint for JS/TS **and Astro**. Missing tools and unfixable errors are visible
warnings; cleanup never reports a failed edit as successful verification. Naming
warnings cover `src/**/*.ts`, `.tsx`, and `.astro`, with Astro dynamic routes
(`src/pages/[slug].astro`, `src/pages/[...path].astro`) supported. Naming is a
warning, not an ESLint naming rule or a blocking check.

OpenCode shares the documented standards, but does not execute Claude hook
bindings. Git hooks and `pnpm check` apply independently of the agent provider;
no runtime-hook parity is claimed.

`src/components/ui/` remains fully protected generated code. Put primitive tests
and stories in `src/components/` (for example `button.test.tsx` and
`button.stories.tsx`), importing `./ui/button`. This preserves coverage without
creating an exception that lets agents edit generated primitives. Other owned
components can colocate their tests and stories normally.

`pnpm test` includes actual hook-process probes, real formatter/Astro-linter
probes, and valid/invalid offline PR inputs. Tests create isolated scratch paths
under the OS temporary directory and print their locations; remove those paths
after verification. They never access real secrets, push, or contact a remote.
