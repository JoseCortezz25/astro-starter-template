# Adapt the Next.js harness to Astro

Checked: 2026-12-01. Scope: read-only comparison with the local sibling
`../template-starter-nextjs` and official documentation. Conclusions below are
project design choices informed by evidence, not Astro-mandated folder rules.

## What the sibling contributes

Its `AGENTS.md`, `CLAUDE.md`, `opencode.json` and provider folders offer useful
role separation, task prompts and progressive context loading. However, they
repeat policy between providers and prescribe Next-specific RSC, Server Actions,
React Query/Zustand, mandatory domain boundaries and component layers. Copying
those rules would give this Astro starter competing instructions.

The original local `.CLAUDE.md` also claimed Next.js, and local rules/roles
contained incompatible recipes (including denying Astro Actions). These have
been replaced with shared references rather than preserving executable legacy
instructions in auto-loaded locations. Existing Claude safety hooks remain.

## Decisions and tradeoffs

| Inherited idea           | Astro adaptation                                            | Tradeoff                                                             |
| ------------------------ | ----------------------------------------------------------- | -------------------------------------------------------------------- |
| Context routing          | One `AGENTS.md`; small provider adapters; canonical `docs/` | Task docs require explicit reads, avoiding always-loaded duplication |
| Screaming architecture   | Feature folders for real business capabilities              | Simple landings stay simple; boundaries grow with evidence           |
| Repository pattern       | Conditional server-side data adapter                        | Less boilerplate, but a growing service may later need extraction    |
| Atomic design            | Reuse primitives and compositions without mandatory tiers   | Less taxonomy, more responsibility on component cohesion             |
| Server/client separation | Build/request/browser boundaries and serializable DTOs      | Islands require explicit hydration/state-sharing choices             |
| Mutations                | Astro Actions or endpoints after adapter/security decisions | Server capabilities are opt-in deployment work                       |
| Provider roles           | Optional Claude planning/review roles; portable prompts     | No automatic OpenCode hook/role parity claim                         |

## Primary evidence

- [Astro islands](https://docs.astro.build/en/concepts/islands/): framework
  components can render static HTML; directives opt into browser behavior.
- [Astro on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/):
  request-time rendering changes adapter and deployment requirements.
- [Astro collections](https://docs.astro.build/en/guides/content-collections/):
  structured content has native loading, schema and query APIs.
- [Astro Actions](https://docs.astro.build/en/guides/actions/): typed validated
  backend functions exist and still need authorization for protected behavior.
- [Claude memory](https://code.claude.com/docs/en/memory): `CLAUDE.md` imports
  shared files; scoped rules reduce unrelated startup context.
- [Claude best practices](https://code.claude.com/docs/en/best-practices): specific
  context and observable feedback are more useful than repeated emphatic rules.
- [OpenCode instructions](https://opencode.ai/docs/instructions/) and
  [configuration](https://opencode.ai/docs/config/): root guidance is discovered;
  provider configuration does not imply equivalent hook enforcement.
- [Claude commands](https://code.claude.com/docs/en/skills) and
  [OpenCode commands](https://opencode.ai/docs/commands/): native Markdown entrypoints
  can share task intent while retaining each provider's loader.

## Limits and revisit triggers

This comparison does not validate a live Claude/OpenCode session, production
adapter, authorization system or browser automation. Recheck provider loading
and syntax when upgrading those CLIs. Revisit feature/repository boundaries
when a concrete application introduces persistence or multiple capabilities.
The inherited barrel hook needs maintainer approval before `src/actions/index.ts`
can be created through Claude's guarded edit tools.
