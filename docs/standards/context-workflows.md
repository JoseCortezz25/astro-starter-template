# Focused context workflows

## Retrieve only what the task needs

1. Load `AGENTS.md` and its matching task reference. Recover an existing task/session
   artifact when one is available; never invent session IDs or nonexistent files.
2. For architecture, dependencies or call-flow questions, follow the root
   CodeGraph instructions before broad filesystem searches. If unavailable or
   failing, report that limitation and use targeted source searches.
3. When a path is known, read the affected symbol and its caller directly. When
   unknown, search names/headings first, then read relevant bounded sections and
   one or two sibling examples. Avoid loading every knowledge document by default.
4. For a cross-cutting change, retrieve each relevant boundary separately: input,
   policy, persistence/transport, UI. State contradictions between docs and actual
   code; do not use a token estimate as evidence of understanding.
5. Before acting, account for requested behavior, affected execution times,
   ownership and runnable verification. Return exact paths, unresolved evidence
   and the next authorized step; retain durable decisions with the task handoff.

## Recover business rules

The starter ships no real users, permissions or business entities. Start from
the user's brief/PRD and current code. For an actual capability, capture in
`docs/features/<capability>.md` only when documentation is authorized:

- Actors and permitted operations, with authorization enforced server-side.
- Entity states and allowed/forbidden transitions, including examples.
- Required fields, validation constraints and errors.
- Visibility rules: public DTOs versus private data for each actor/context.
- Business invariants and their owning service, boundary and test locations.

Retrieve by the relevant actor/entity/rule heading rather than reading an entire
PRD for every task. Distinguish supplied requirements, verified behavior and open
questions. Missing permissions or transition rules require a human decision,
not an invented admin role or guessed state machine.

## Route the implementation

| Need                  | Owner and execution boundary                                                    |
| --------------------- | ------------------------------------------------------------------------------- |
| Static page/content   | `src/pages/`, `src/layouts/`, validated content collections; build-time         |
| Browser interaction   | Small React island, explicit `client:*`, local UI state                         |
| Request-specific data | Explicit on-demand route + adapter, public DTOs                                 |
| Mutation              | Authorized/validated Astro Action or endpoint; domain service for actual policy |
| External storage/API  | Focused server adapter; repository interface only when justified                |
| Shared/capability UI  | Existing atomic components or capability-local components                       |
| Design conversion     | `.agents/skills/figma-to-code/SKILL.md`                                         |
| Wireframe prompt      | `.agents/skills/ui-to-json/SKILL.md`                                            |
| Specialist workflow   | [Role workflows](../workflows/README.md)                                        |

Read [Astro architecture](../architecture/astro.md) before choosing hydration,
request-time rendering or shared state. A frontend prompt does not authorize a
backend, deployment adapter, dependency install or remote operation.
