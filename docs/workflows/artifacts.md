# Artifact and handoff contract

Inspection, analysis, review and planning requests are read-only by default.
Return their deliverable in chat unless the user or parent explicitly authorizes
saving that document. A request to implement includes necessary in-scope docs;
it does not authorize dependency changes, publishing or application edits by
these specialist planning roles.

## Before work

Read `AGENTS.md`, the selected workflow, its routed project reference and the
supplied task/log. Reuse existing requirements and decisions; a missing session
file or runtime ID is not a blocker. State missing evidence instead of filling
it with fictional users, rules, measurements or tool results.

## Persist documents only within authorized scope

- Reuse the existing PRD; otherwise `product.md` is the default when creating a
  PRD was requested. Use the [PRD template](../../.claude/tasks/template/product-template.md)
  as an output outline, not a source of product requirements.
- Save plans under `.claude/plans/` and audits/reviews/context reports under
  `.claude/reports/`, using the selected procedure's filename. Reuse the existing
  feature's artifact; a filename slug is not a runtime session identity.
- Keep institutional knowledge in its owning `docs/` file and link new references
  from `docs/README.md`. Provider folders route there instead of holding copies.
- Keep the parent-owned feature/task document as the coordination source of truth.
  If ODD tracking already exists, append the handoff to its Log through the parent;
  do not create a second session or edit a shared log concurrently.
- Without an existing tracker, create a local context log only when continuity
  is needed and writing it is authorized. Use `.claude/tasks/<feature>-context.md`
  and the [context template](../../.claude/tasks/template/context-session-template.md).
  Append events; corrections reference prior entries. The latest event owns status.
- Preserve unrelated content. Read back saved files, resolve links and report
  exact changed paths. A denied write remains denied across tools/providers.

## Session identity

Use a runtime session ID only when the top-level runtime supplied and registered
it. Omit the field when unavailable; never derive one from a slug, date or UUID,
and never register a session just to satisfy a template. A document path is the
handoff key. Engram follows the root project-resolution and identity protocol;
a local log is neither registration nor permission to write memory.

## Return a bounded handoff

Include: requested scope; covered requirement IDs when supplied; artifact path
or inline result; verified decisions with source paths; assumptions and remaining
questions; exact checks and observed results; blockers; and the next owner/action.
A recommendation is not implementation approval. Label checks as passed, failed,
skipped or pending; record why evidence is unavailable. Completion requires every
applicable output section, with inapplicable sections explained rather than invented.
