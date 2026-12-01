# Context: <feature>

Objective: <requested outcome>
Task document: <existing source-of-truth path, if any>
Related artifacts: <paths>

Use only when a local continuity log is authorized and no existing tracker
already serves that purpose. This file's path is its handoff key. Include a
runtime session ID only when the runtime supplied and registered one; otherwise
omit the field. The latest event below owns status, so the header need not mutate.

## Log

Append events using this outline; replace placeholders with evidence, not guesses.
The parent coordinates concurrent handoffs. Corrections reference earlier entries.

### <date/time> — <role>: <action>

- Status: active | waiting | blocked | partial | complete
- Scope/requirements: <task and requirement IDs when supplied>
- Decisions: <confirmed decision and brief rationale>
- Evidence: <source paths and exact command/result, or pending check and reason>
- Artifacts: <new/updated plan/report paths; link instead of duplicating content>
- Blockers/assumptions: <gap and exact decision or prerequisite>
- Next owner/action: <handoff and next executable step>

Mark complete only after applicable acceptance checks were observed. A local
status does not mean stakeholder approval, native review approval or publishing.
