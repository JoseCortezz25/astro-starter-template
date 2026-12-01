# Shared project policy

For source changes, load [team conventions](docs/standards/team-conventions.md):
naming, TypeScript, copy ownership, styling, atomic boundaries and story taxonomy.
For context retrieval, requirements or a routing/data decision, load
[context workflows](docs/standards/context-workflows.md).

`AGENTS.md` owns authorization and the task router;
[Astro architecture](docs/architecture/astro.md) owns rendering/data boundaries;
[development](docs/guides/development.md) owns runnable checks.
This policy is shared across providers. Claude path rules are loading adapters,
not a second set of standards. Runtime hook coverage is provider-specific.
