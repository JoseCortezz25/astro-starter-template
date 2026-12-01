# Astro-first architecture

Use the framework's rendering boundary first; add domain layers only when they
hide real business complexity. This starter does not require a repository,
state library or domain interview to build a landing page.

## Choose the execution model

| Workload                 | Default                                             | Add only when needed                               |
| ------------------------ | --------------------------------------------------- | -------------------------------------------------- |
| Landing or brochure      | `.astro` pages/layouts and static content           | A script or small React island for interaction     |
| Blog, docs or catalog    | Content collections with a validated schema         | A remote loader or request-time data for freshness |
| Personalized application | Explicit request-time routes and deployment adapter | Feature services, repositories and authorization   |

Astro renders framework components to HTML unless a `client:*` directive requests
hydration. Pick `client:load` for immediately required interaction,
`client:visible` for below-fold widgets, and `client:idle` for non-critical UI.
`client:only="react"` skips server rendering; reserve it for browser-only code.
Separate islands are separate React roots: ordinary React context does not cross
them. Prefer one cohesive island or explicit events/store only if sharing is real.
See the [Astro islands guide](https://docs.astro.build/en/concepts/islands/).

## Rendering and data flow

```text
Static:       content/loader -> schema -> page/layout -> HTML + public props
Request-time: request -> authorization/validation -> use case -> repository -> DTO -> response
Browser:      hydrated island -> action/endpoint -> validated result -> local UI state
```

Static frontmatter executes during the build: its fetched data stays at that
build's freshness until rebuilt. Request-time frontmatter executes per request.
Choose an adapter and route prerender policy deliberately before implementing
personalized pages, server islands or mutations. The starter has no server
adapter by default. See [on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/).

Content collections are a natural boundary for structured editorial data. Keep
schemas and loaders in `src/content.config.ts`, and use collection APIs rather
than inventing repository interfaces around every Markdown file. Check the
installed Astro version's imports; current official examples use `astro/zod`.
See [content collections](https://docs.astro.build/en/guides/content-collections/).

For application data, put an external system behind a focused server-side
function. Introduce a repository interface when domain policy, multiple storage
implementations, repeated queries or test substitution justify it. A service
or use case owns business rules; an adapter owns SQL/HTTP details. Domain code
should not import Astro request types or React. Inject the implementation at
the route/action boundary rather than using a global service locator.

Only explicit public DTOs become island props. A server-rendered component is
not permission to serialize private records. Validate external input with Zod;
a schema is not authorization. Handle forbidden, invalid, missing and upstream
failure separately when the capability needs them.

## Mutations and state

Astro Actions are supported; they are not Next.js Server Actions. Register them
in the framework entrypoint `src/actions/index.ts`, validate input and enforce
authorization in the server handler for protected operations. Use endpoints
for webhooks or custom HTTP contracts. On-demand rendering needs an adapter;
HTML form calls to Actions also require an on-demand rendered page. See
[Astro Actions, including security](https://docs.astro.build/en/guides/actions/).

The inherited Claude barrel hook currently blocks every `index.ts` other than
`src/utils/index.ts`, including Astro's required action registration file.
Before adopting Actions, ask the maintainer to permit that framework entrypoint.
Do not bypass the hook through a shell write or another provider.

Use local React state for island interaction. Add a cross-island store or
server-cache library only with an explicit lifecycle/ownership requirement.
React Hook Form is optional for complex React forms, not mandatory for HTML
forms. Astro does not use Next routing, `use client`, `use server`, `next/*`,
RSC-first architecture or `revalidatePath`.

## Organization that grows with the product

Keep the existing `src/pages/`, `src/layouts/`, `src/components/ui/` and
`src/lib/` conventions. Existing atomic folders can hold useful components;
do not manufacture atoms/molecules/organisms for a one-off section.
When business capabilities emerge, a proposed structure is:

```text
src/features/booking/
  components/          # feature UI, Astro or React as needed
  booking.schema.ts    # transport validation
  booking.service.ts   # business operations
  booking.repository.ts # only if the abstraction earns its cost
  booking.test.ts
src/pages/booking.astro # thin framework composition boundary
```

This is conditional screaming architecture, not folders to generate in advance.
Features expose narrow interfaces; shared UI/lib stays domain-independent.
Prefer explicit imports and avoid re-export-only barrels. Preserve framework
entrypoints rather than treating them as arbitrary barrels; Claude's current
hook exception requires maintainer action as noted above.
