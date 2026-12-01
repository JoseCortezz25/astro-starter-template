# Team conventions

These are team policies, not claims that every rule is enforced by ESLint.
Installed configs and scripts remain authoritative for actual checks. Preserve
library primitives in `src/components/ui/` and framework-owned filenames.

## Naming and TypeScript

- Use English identifiers, kebab-case folders and component filenames:
  `login-form.tsx` exports named `LoginForm`; Astro files also use kebab-case.
  Respect required default exports in framework/config/story metadata APIs.
- Hooks: `use-auth.ts` exports `useAuth`. Purpose-specific files use
  `.schema.ts`, `.types.ts`, `.service.ts`, `.util.ts`; a store, if actually needed,
  uses `.store.ts`. Keep existing `src/lib/utils.ts` rather than renaming it.
- Variables/functions use descriptive camelCase; booleans start with `is`, `has`,
  `should` or `can`. Global immutable constants use SCREAMING_SNAKE_CASE.
- Handler implementations use `handleSubmit`; callback props use `onSubmit`.
  Data access uses `fetch`/`get`/`load` plus resource; transformations use verb +
  object, such as `formatColorToHex`.
- Component props use `LoginFormProps`; types/interfaces use clean PascalCase
  without `I`/`Interface` prefixes. Zod values use camelCase + `Schema`, such as
  `loginSchema`; derive `Login` with `z.infer<typeof loginSchema>`.
- For authored finite status/value sets, define a const object with `as const`
  and derive its union type. This preserves the team's runtime/type single source
  of truth; it is not a reason to rewrite generated/library type definitions.
- Named interfaces describe nested object shapes instead of anonymous nested
  interfaces. Reuse utility types and `import type`; narrow `unknown` rather than
  using explicit `any`. Remove unused code; `_` marks intentional unused arguments.
  Keep production console output intentional rather than leftover debugging.

```typescript
const STATUS = { ACTIVE: "active", INACTIVE: "inactive" } as const;
type Status = (typeof STATUS)[keyof typeof STATUS];

interface UserAddress {
  street: string;
}

interface User {
  address: UserAddress;
  status: Status;
}
```

## Copy ownership

- Keep one `messages.ts` per actual business capability, alongside its components
  and services. Use it for capability labels, errors, descriptions and validation
  messages. Do not generate fictional domains to hold text.
- Shared actions/states used by multiple capabilities belong in
  `src/config/messages.ts` when that shared layer is needed. One-off editorial
  headings may stay with their page/content owner; no text-map layer is required
  for a static landing. This is the Astro adaptation of domain-centralized copy.
- Export descriptive nested message objects with `as const`; use functions for
  dynamic text and pluralization rather than concatenating strings in components.
  Preserve the existing product language. New technical artifacts default to English.

## Styling and atomic boundaries

- Reuse `src/styles/global.css` tokens, Tailwind utilities and shadcn primitives.
  Use `cn()` for conditional React classes, `class:list` for Astro and existing
  variant helpers for supported sizes/states. Define variants consistently.
- Design mobile-first. Extract genuinely repeated style groups into focused
  component CSS; use `@apply` for registered utilities. Raw/scoped Astro CSS is
  valid for unsupported or component-specific needs. Static values use utilities;
  inline values are reserved for genuinely runtime-dependent values.
- Classify reusable components as atoms (one presentational unit), molecules
  (one coordinated UI task) or organisms (a complete feature section). Apply these
  boundaries without manufacturing unused folders. Atoms/molecules receive props
  and emit callbacks; they own UI state, not domain policy or direct API calls.
- Organisms may coordinate feature hooks/services; domain rules stay in focused
  services. Layout/parent owns external margins and positioning. Avoid business
  prop drilling through UI-only layers; context is scoped to a cohesive island.
- Astro owns `src/layouts/` and `src/pages/`; no parallel template/page component
  hierarchy is needed. Separate React islands do not share ordinary React context.

## Storybook taxonomy and placement

Read the Figma page/group/name/variant hierarchy when a design reference exists.
A design page with only a type denotes shared scope; an entity + type denotes
that capability. Mirror the supplied hierarchy in story titles, including its
group and component names and supported variant/spec distinctions. Shared titles
may look like `Atoms/Buttons/Button`; capability titles include the entity first.
These are examples, not invented labels to impose on an existing library.
Preserve current titles such as `UI/Button` unless the requested design supplies
a different taxonomy. If no Figma taxonomy exists, classify from responsibility;
do not claim a design-system match.

Use `*.stories.tsx`, typed metadata/args and `tags: ["autodocs"]` for React UI.
Decorators supply necessary contexts only. Document supported states/variants,
not a fictional matrix. Colocate stories/tests with authored consumers. For
protected primitives, put them **outside** `src/components/ui/`, for example
`src/components/button.stories.tsx` and `src/components/button.test.tsx`, importing
the primitive explicitly. Keep source protection intact; no guard exception is
needed for story/test work. Capability stories remain with their capability.
The configured React renderer does not render `.astro` pages or prove hydration.

See [development checks](../guides/development.md) for observed test/build evidence
and [Astro architecture](../architecture/astro.md) for execution boundaries.
