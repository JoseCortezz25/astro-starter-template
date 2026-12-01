# Author an optional Claude role

This is an authoring note, not a registered agent definition.
Create a role only when recurring tasks benefit from a bounded specialty.
Use valid `name` and `description` frontmatter and the minimum required tools;
read-only planning/review roles use `Read, Glob, Grep`.

The role should read `AGENTS.md`, route to the matching canonical `docs/`
reference, then return affected paths, evidence, assumptions and checks.
Preserve authorization boundaries and use runtime-supplied identities only.
Keep policy in `docs/`, not copied into the role. Test discovery manually in a
fresh Claude session before claiming support.
