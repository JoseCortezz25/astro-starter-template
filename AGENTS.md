# Astro project instructions

This is an Astro-first starter: TypeScript, React islands, Tailwind, shadcn/ui,
Zod, tests and Storybook. Read `package.json` and config files for installed
versions and available scripts; they are authoritative over prose.

## Work loop

1. Establish the requested outcome and inspect the affected code. Investigation
   requests are read-only. Ask only when a consequential decision is unresolved.
2. Read the matching reference below, not every document. Identify build-time,
   request-time and browser execution before designing a data flow.
3. Implement the smallest coherent change. For behavior changes, reproduce with
   a focused failing test when practical, then fix and rerun it.
4. Run the applicable checks in `docs/guides/development.md`. Report observed
   results and unavailable checks; keep documentation aligned with the change.

## Context router

| When working on                                       | Read before changing                  |
| ----------------------------------------------------- | ------------------------------------- |
| Pages, islands, data, forms, features or architecture | `docs/architecture/astro.md`          |
| Components, styles, validation, tests or Storybook    | `docs/guides/development.md`          |
| Agent setup, prompts, commands, rules or maintenance  | `docs/guides/ai-harness.md`           |
| Documentation or durable decisions                    | `docs/README.md`                      |
| Why this differs from the Next.js template            | `docs/research/harness-adaptation.md` |

## Boundaries

- Use Astro pages/layouts for server-rendered markup; hydrate React only for
  browser interaction. Keep server credentials and repository implementations
  out of browser import graphs and serialized props.
- Keep source identifiers and new technical artifacts in English. Follow an
  existing product's copy language when extending it.
- Preserve unrelated changes. Dependency, deployment and credential changes
  require explicit scope; commits, publishing and destructive operations need
  their own authorization.
- Existing Claude hooks remain enabled. A blocked operation is a maintainer
  decision, not permission to use another tool to bypass the guard.

Read [team standards](RULES.md) before changing code. For discovery, design,
implementation planning, audits or knowledge ingestion, select the matching
[specialist workflow](docs/workflows/README.md) and use its acceptance criteria.
