<div align="center">

# Astro Starter Template

![Astro](https://img.shields.io/badge/Astro-7.4.13-BC52EE?style=for-the-badge&logo=astro)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=for-the-badge&logo=tailwind-css)

**An Astro-first starter with React islands, Tailwind CSS v4, shadcn/ui, Zod, Vitest, Storybook and a tested AI-assistant harness.**

[Quick Start](#-quick-start) • [Features](#-features) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack) • [AI-Assisted Development](#-ai-assisted-development) • [Documentation](#-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Quick Start](#-quick-start)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Available Scripts](#-available-scripts)
- [Code Standards](#-code-standards)
- [Development Workflow](#-development-workflow)
- [AI-Assisted Development](#-ai-assisted-development)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 🎯 Overview

A starter for content-led sites and applications that render on the server by default and hydrate React only where the browser needs interaction. Output is static unless a project adds a server adapter, which is a deliberate project decision rather than a template default.

### Key Highlights

- ⚡ **Astro 7** pages and layouts, with **React 19** islands
- 🎨 **Tailwind CSS v4** with **shadcn/ui** primitives
- 🏗️ **Atomic Design** component folders and a documented growth path to feature folders
- 📝 **TypeScript** in strict mode with the `@/*` alias for `src/`
- ✅ **Zod 4** for validation at boundaries
- 🧪 **Vitest** and **Testing Library** for logic and React components
- 📚 **Storybook** for React UI
- 🤖 **AI harness** for Claude Code and OpenCode, enforced by hooks, Husky and CI

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** `^22.23.4 || ^24.15.0 || >=26.0.0` (CI runs Node 24.15.0)
- **pnpm** 10.33.2 (declared in `package.json`; use Corepack or install it directly)

### Installation

```bash
# Clone the repository
git clone https://github.com/JoseCortezz25/astro-starter-template.git
cd astro-starter-template

# Install dependencies (also installs the Husky hooks)
pnpm install

# Start the development server
pnpm dev
```

Open the URL printed by `astro dev` (Astro's default is `http://localhost:4321`).

### Next Steps

```bash
# Develop React components in isolation
pnpm storybook

# Run the unit and component tests
pnpm test

# Run every required check (format, lint, types, tests)
pnpm check

# Build for production and preview it
pnpm build
pnpm preview
```

---

## ✨ Features

### Core Features

- Server-rendered `.astro` pages and layouts, with `client:*` islands only where needed
- Content collections wired through `src/content.config.ts`
- Static output by default; on-demand rendering needs an adapter chosen by the project
- Base layout, markdown layout and a 404 page

### Developer Experience

- Strict TypeScript and Astro diagnostics through `astro check`
- ESLint, Prettier and lint-staged on commit
- Conventional Commit and branch-name enforcement
- Colocated tests and stories next to the component they cover

### Quality Gates

- `pnpm check` runs the same checks locally, in `pre-push` and in PR CI
- Claude hooks block barrel files, config edits, secret reads and dangerous git commands
- A PR judge workflow verifies PR conventions and runs the checks

---

## 🏗️ Architecture

### Execution model

Decide where code runs before designing a data flow:

| Where                   | What runs there                                      |
| ----------------------- | ---------------------------------------------------- |
| Build time              | `.astro` frontmatter, content collections            |
| Request time (optional) | On-demand pages and actions, only with an adapter    |
| Browser                 | Hydrated React islands and their client-side effects |

Server credentials and repository implementations stay out of browser import graphs and serialized props.

### Atomic Design

UI lives under `src/components/` in `atoms`, `molecules`, `organisms`, `layout` and `ui` (shadcn primitives). When a real capability appears, it grows into `src/features/<capability>/`. Placement rules are in [`.claude/knowledge/file-structure.md`](.claude/knowledge/file-structure.md) and [`.claude/rules/folder-structure.md`](.claude/rules/folder-structure.md).

Details on islands, data flow and mutations: [`.claude/knowledge/architecture-patterns.md`](.claude/knowledge/architecture-patterns.md).

---

## 🛠️ Tech Stack

### Core Framework

- **Astro** 7.4.13 with `@astrojs/react`
- **React** 19.3.1
- **TypeScript** 6.0.3

### UI & Styling

- **Tailwind CSS** 4.3.5
- **shadcn/ui** (configured in `components.json`)

### Validation

- **Zod** 4.6.7

### Testing & Documentation

- **Vitest** 5.1.2 with Testing Library and jsdom
- **Storybook** 10.6.10 for React components

### Development Tools

- **ESLint** 10.16.0, **Prettier** 3.10.1
- **Husky** 9.1.7, lint-staged and Commitlint
- **pnpm** 10.33.2 as package manager

Versions above are the ones installed from `pnpm-lock.yaml`.

---

## 📁 Project Structure

```text
.
├── src/
│   ├── assets/            # fonts, images
│   ├── components/        # atoms, molecules, organisms, layout, ui
│   ├── content/           # content collection entries
│   ├── layouts/           # base-layout.astro, markdown-layout.astro
│   ├── lib/               # constants and utilities
│   ├── pages/             # index.astro, 404.astro
│   ├── styles/            # global styles
│   └── content.config.ts
├── tests/                 # harness, guard, link and build tests
├── scripts/               # convention verifiers used by Husky and CI
├── docs/                  # guides, specialist workflows, decisions
├── .claude/               # knowledge, rules, agents, commands, hooks
├── .opencode/             # OpenCode agents and commands
├── .agents/skills/        # shared skills
├── .github/workflows/     # PR judge
└── .storybook/            # Storybook config
```

### File Naming Conventions

Naming rules (files, components, hooks, schemas) live in [`.claude/rules/naming-conventions.md`](.claude/rules/naming-conventions.md); a hook warns when a new file breaks them.

---

## 🔨 Available Scripts

### Development

```bash
# Start the dev server
pnpm dev

# Preview the production build
pnpm preview

# Run the Astro CLI
pnpm astro

# Start Storybook on port 6006
pnpm storybook

# Build Storybook
pnpm build-storybook
```

### Building

```bash
# Create the production build
pnpm build
```

### Testing

```bash
# Run all tests once
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Build, then assert on the static output
pnpm test:smoke
```

### Code Quality

```bash
# Lint
pnpm lint

# Lint and fix
pnpm lint:fix

# Format
pnpm format

# Check formatting without writing
pnpm format:check

# Astro and TypeScript diagnostics
pnpm typecheck

# Format check, lint, typecheck and tests
pnpm check
```

### Git Hooks

```bash
# Install Husky hooks (runs on pnpm install)
pnpm prepare
```

---

## 📏 Code Standards

Project rules are path-scoped files in [`.claude/rules/`](.claude/rules/):

| Rule                                                      | Covers                                |
| --------------------------------------------------------- | ------------------------------------- |
| [naming-conventions](.claude/rules/naming-conventions.md) | File, component and symbol names      |
| [code-quality](.claude/rules/code-quality.md)             | TypeScript and general code quality   |
| [folder-structure](.claude/rules/folder-structure.md)     | Placement, imports and barrel files   |
| [rendering-and-data](.claude/rules/rendering-and-data.md) | Build, request and browser boundaries |
| [forms](.claude/rules/forms.md)                           | Forms, Zod and Astro Actions          |
| [styling](.claude/rules/styling.md)                       | Tailwind and shadcn usage             |
| [copy-and-messages](.claude/rules/copy-and-messages.md)   | User-facing text                      |
| [storybook](.claude/rules/storybook.md)                   | Stories for React components          |

Team-wide policy is summarized in [RULES.md](RULES.md). Imports use the `@/*` alias for `src/`.

---

## 🔄 Development Workflow

### 1. Feature Development

```bash
# Branch names use a Conventional Commit type and a lowercase slug
git switch -c feat/your-feature

pnpm dev
pnpm check

git commit -m "feat: add your feature"
```

### 2. Component Development with Storybook

```bash
pnpm storybook
# http://localhost:6006
```

Colocate the story and the test next to the component, for example `src/components/button.stories.tsx` and `src/components/button.test.tsx`.

### 3. Commit Conventions

Commits follow Conventional Commits with a header of at most 100 characters (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `build`, `ci`). Do not add `Co-Authored-By` or AI attribution lines.

### 4. Git Hooks

- `pre-commit`: branch convention, lint-staged formatting and lint fixes, typecheck
- `commit-msg`: Conventional Commit header and Commitlint
- `pre-push`: branch convention and `pnpm check`

See [development guide](docs/guides/development.md) for check scope and CI.

---

## 🤖 AI-Assisted Development

The harness serves Claude Code and OpenCode from one set of project instructions ([AGENTS.md](AGENTS.md)). Knowledge and rules live in `.claude/`; OpenCode reads the same sources.

### Harness contents

- **Agents** (8) <!-- count:agents=8 -->: [`.claude/agents/`](.claude/agents/) — `astro-builder`, `business-analyst`, `code-audit`, `code-reviewer`, `domain-architect`, `project-consultant`, `shadcn-builder`, `ux-ui-designer`
- **Skills** (9) <!-- count:skills=9 -->: [`.agents/skills/`](.agents/skills/) — `atomic-design`, `commit-conventions`, `figma-to-code`, `frontend-design`, `react-19`, `tailwind-4`, `typescript`, `ui-to-json`, `zod-4`
- **Rules** (8) <!-- count:rules=8 -->: [`.claude/rules/`](.claude/rules/)
- **Knowledge** (6) <!-- count:knowledge=6 -->: [`.claude/knowledge/`](.claude/knowledge/)
- **Commands** (4) <!-- count:commands=4 -->: [`.claude/commands/`](.claude/commands/) — `/astro-plan`, `/astro-check`, `/figma-to-code`, `/ui-to-json`
- **Hooks** (6) <!-- count:hooks=6 -->: [`.claude/hooks/`](.claude/hooks/) — barrel-file, config-file and secret guards, dangerous-git blocker, format-and-lint, naming warning

### MCP servers

Declared in [`.mcp.json`](.mcp.json) for Claude Code and mirrored in [`opencode.json`](opencode.json) for OpenCode:

| Server            | Purpose                                       |
| ----------------- | --------------------------------------------- |
| `shadcn`          | Browse and add shadcn/ui components           |
| `chrome-devtools` | Inspect a running page in Chrome              |
| `figma-desktop`   | Read designs from the local Figma desktop app |

No provider keys or paid model are configured. Servers are launched with `npx ... @latest`, so versions are not pinned.

### Using it

Start Claude Code or OpenCode at the repository root, use `/astro-plan` for a read-only proposal and `/astro-check` for verification. Setup, prompts and tool boundaries: [AI harness guide](docs/guides/ai-harness.md). Specialist roles and acceptance criteria: [workflows](docs/workflows/README.md).

---

## 📚 Documentation

### Internal Documentation

- [Documentation index](docs/README.md): task-based routing and ownership
- [Development guide](docs/guides/development.md): checks, hooks and CI
- [AI harness guide](docs/guides/ai-harness.md): entrypoints, commands and boundaries
- [Specialist workflows](docs/workflows/README.md): role procedures and artifacts
- [Project knowledge](.claude/knowledge/): architecture, structure, stack, constraints
- [Project rules](.claude/rules/): path-scoped conventions
- [Decisions](docs/decisions/README.md): durable decision records

### External Resources

- [Astro documentation](https://docs.astro.build)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Zod](https://zod.dev)
- [Vitest](https://vitest.dev)
- [Storybook](https://storybook.js.org/docs)

---

## 🤝 Contributing

1. Create a branch named `<type>/<slug>` (for example `fix/button-focus`).
2. Make the change with a focused test when behavior changes.
3. Run `pnpm check` before pushing; `pre-push` runs it too.
4. Open a pull request. CI verifies conventions and runs the checks.

Commits, publishing and destructive operations need their own authorization when an AI assistant is involved; see [AGENTS.md](AGENTS.md).

---

## 👨‍💻 Author

**JoseCortezz25** — [github.com/JoseCortezz25](https://github.com/JoseCortezz25)
