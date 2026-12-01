# Shared task context

Use [specialist workflows](../../docs/workflows/README.md) and their
[artifact contract](../../docs/workflows/artifacts.md) from either provider.
This directory holds optional local context logs and templates, not a second
runtime session registry or a mandatory tracker for every request.

## Continue work

1. Read the parent-supplied feature/task document first. If ODD tracking exists,
   its task document and Log remain authoritative; do not create a parallel log.
2. For authorized multi-session work without a tracker, use
   `<feature>-context.md` and the [context template](template/context-session-template.md).
   The descriptive filename is a local locator, not a generated session ID.
3. Append concise events with status, evidence, artifact links, blockers and next
   owner. Keep earlier decisions; correct them with a later referenced event.
   The latest event owns status. The parent serializes shared-log writes.
4. On resumption, reconcile the latest event with actual files/check results.
   Completion requires observed acceptance and disclosed pending/failed checks.
   Archive only when requested; age alone does not authorize moving files.

A runtime session ID may be recorded only if supplied and registered by the
runtime; otherwise omit it. Log files do not grant tool permissions or authorize
writes. Read-only tasks return their handoffs in chat. Plans live in
`.claude/plans/`; audits/reviews/context reports in `.claude/reports/`; shared
institutional knowledge in indexed `docs/` references.

Use the [PRD template](template/product-template.md) only for requested product
discovery, not to invent a business domain or fixed technical targets.
