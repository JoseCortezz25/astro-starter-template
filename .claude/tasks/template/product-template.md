# <Product or feature> — Requirements

Owner: <known owner or unspecified>
Status: draft | awaiting decision | approved (only with actual approval evidence)
Updated: <date>

Use after the [seven-step discovery](../../../docs/workflows/business-analyst.md).
Return inline unless document writes are authorized. Reuse the existing PRD;
otherwise save as `product.md`. This outline supplies no product requirements,
fictional roles, security defaults or numeric targets. Mark unknowns explicitly.

## Summary and problem

Current situation, target audience, desired outcome and value proposition.

## Stakeholders

Primary/secondary users, goals, pain points, context/skill constraints and decision
makers. Include only evidenced roles and note missing approval ownership.

## Scope

Confirmed in-scope outcomes; non-goals; constraints; dependencies; assumptions.

## Stories and priorities

For each story: stable ID, “As a <user>, I want <action> so that <benefit>”,
Must/Should/Nice-to-have priority, observable acceptance and named failure cases.
Distinguish confirmed MVP from proposed later phases.

## Functional requirements

FR IDs, linked stories, behavior/rules and acceptance examples.

## Non-functional requirements

Applicable performance, security, scalability, usability, accessibility,
reliability and maintainability requirements. Each NFR needs an agreed target,
measurement method and acceptance check, or an explicitly unresolved target.

## Business rules and permissions

Rule IDs, invariants, lifecycle transitions, validation, actor/action/resource
permissions and data visibility. Mark not applicable when no business domain exists.

## Data requirements

Real entities/fields, relationships, ownership, public/private data and lifecycle.
Do not turn example entity fields into a mandated storage schema.

## Integrations and interface

External contracts/dependencies, failure/recovery expectations, page/journey and
copy requirements. Mark unspecified services and deployment needs explicitly.

## Risks

Risk, category, impact, severity (Low/Medium/High/Critical), likelihood
(Low/Medium/High), mitigation and owner or unresolved ownership.

## Success metrics and phases

Metric, definition, target, measurement method and owner. MVP outcomes and future
candidates remain separate; no analytics installation is implied.

## Open questions and assumption validation

Unresolved decision, consequence, owner and evidence needed. A question is not a requirement.

## Glossary and references

Domain terms, source paths/links, dated research and related decisions.

## Approval and change history

Actual approval evidence and scope, if any; dated requirement changes and why.
A completed draft does not authorize implementation or imply approval.
