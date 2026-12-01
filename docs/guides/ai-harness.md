# Shared AI harness

One project policy, two provider entrypoints. The harness is provider-neutral;
it does not select a model, install remote tools or assume access to secrets.

## Entrypoints and loading

| Runtime     | Entry                                              | Task context                             |
| ----------- | -------------------------------------------------- | ---------------------------------------- |
| Claude Code | `CLAUDE.md` imports `AGENTS.md` using `@AGENTS.md` | Scoped `.claude/rules/` route to `docs/` |
| OpenCode    | Root `AGENTS.md` discovered by the runtime         | Router paths are read on demand          |

`.CLAUDE.md` is only a legacy notice, not a supported loader filename.
`opencode.json` declares the official schema without duplicating the root
instructions or pinning a provider. OpenCode does not automatically apply
Claude rules/hooks as equivalent enforcement. Its behavior is driven by
`AGENTS.md`, its native permissions and the selected runtime's configuration.
See [Claude memory/imports](https://code.claude.com/docs/en/memory),
[OpenCode instructions](https://opencode.ai/docs/instructions/) and
[OpenCode config](https://opencode.ai/docs/config/).

Claude hooks in `.claude/settings.json` are preserved: secret/config/barrel/git
guards plus formatting and naming checks. They cover their configured tool
events, not every possible access path. Project prose is guidance, not a sandbox.
When a guard blocks authorized work, report the exact path and maintainer action;
do not turn an alternate tool into an escape hatch. OpenCode has no equivalent
custom hooks installed by this template. Never claim cross-provider parity.

## Task commands

Both providers have Markdown commands in their native `commands/` folders:

- `/astro-plan <task>`: read-only rendering/data-boundary proposal.
- `/astro-check <scope>`: run existing checks, report evidence; no fixes.
- `/figma-to-code <reference>`: implement an explicitly requested design using
  existing tokens; report inaccessible design data rather than guessing it.
- `/ui-to-json <brief>`: produce a structured prompt without writing application code.

The small adapters route to this guide and canonical task procedures. They do
not promise installed MCP servers. Claude's existing specialized agents remain
optional, read-only planning/review roles; OpenCode can perform the same tasks
from a normal prompt without importing Claude-specific role syntax. See
[Claude commands](https://code.claude.com/docs/en/skills) and
[OpenCode commands](https://opencode.ai/docs/commands/).

## Prompt contract

Give the model the outcome, relevant paths, constraints, acceptance examples
and requested evidence. Label assumptions and distinguish a plan from permission
to edit. Prefer a short observable completion criterion over persona emphasis
or demands for private chain-of-thought. Anthropic recommends specific context
and feedback loops; the same concrete contract is usable by generic models.
See [Claude best practices](https://code.claude.com/docs/en/best-practices).

```text
Plan only: add a newsletter form to src/pages/index.astro.
Read AGENTS.md and docs/architecture/astro.md. Explain static vs request-time
tradeoffs, validation and deployment needs. Do not edit files or add services.
Return affected paths, assumptions and acceptance checks.
```

```text
Implement an accessible pricing toggle as one React island.
Read AGENTS.md and docs/guides/development.md. Reuse existing UI/tokens.
Acceptance: keyboard activation switches monthly/annual prices and the selected
state is announced. No backend or global store. Add a React regression test
and stories for supported states. Report the hydration choice and check results.
```

```text
Review only the changed data path for secret leakage and validation failures.
Read AGENTS.md and docs/architecture/astro.md. Return findings with path:line,
impact and a reproducer; distinguish observed defects from missing evidence.
Do not change files. Do not claim a test passed unless you ran it.
```

For a smaller-context generic model, request one bounded behavior at a time,
name the exact files/docs and require a short handoff (changed paths, decisions,
checks, blockers). For Claude, optional plan mode and role delegation can aid
exploration; they do not change scope or authorization. Never require a made-up
session ID, a specific Task-tool invocation or a vendor's hidden reasoning.

## Command procedures

**Plan:** inspect affected source, choose rendering time and hydration boundary,
identify input validation/data ownership, then list the smallest implementation
and verification steps. Mark unknown deployment/authentication needs explicitly.

**Check:** inspect scripts and requested scope; run applicable non-mutating
checks from the development guide. Report command, exit result and relevant
failure. Do not install dependencies, rewrite files or publish as a side effect.

**Design:** inspect supplied design reference through available authorized tools,
then existing source, tokens and primitives. Implement semantic Astro markup
with only necessary interactive islands. Report source gaps and visual/browser
checks actually performed.

**Prompt JSON:** return `objective`, `context_paths`, `constraints`,
`acceptance_criteria`, `checks` and `open_questions`. Preserve supplied copy;
label missing design details. Produce JSON in chat unless a file is requested.

## Maintain and smoke-check

Change shared policy in `AGENTS.md`/`docs/`, not independently per provider.
After editing instructions, start fresh sessions at the root when validating
loading. In Claude, inspect `/memory`; in either runtime, ask it to identify the
entrypoint and relevant docs for a static landing, a React widget and a data
mutation. Compare the answers with the architecture guide. Then invoke each
custom command with a bounded harmless scope. These are manual acceptance
checks, not runtime tests performed by the template's unit suite.
