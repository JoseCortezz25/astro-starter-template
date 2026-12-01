Modernize the Astro starter and its AI harness. Branch: chore/astro-upgrade-and-tooling.
Delivery: ask-on-risk; estimated 400–600 authored lines. Runner: pnpm.

## Specs

S1: "actualices por completo este proyecto a la ultima versión de Astro" while preserving "zod, react, tailwind, typescript, shadcn, y demás, ademas de una capa de testing y storybook."
S2: "analices ese harness, y crees uno para astro" with Claude Code and OpenCode; assess data flow, repositories and screaming architecture.
S3: "una propuesta de como vamos a manejar el docs/ para que tenga información organizada y estructurada para que la AI la tome de referencia."

## Tasks

T1 S1 — delegated tooling and verification; verified, a501c1c. Risk: item 5 (dependencies).
T2 S2–S3 — delegated harness, architecture and docs; verified, this commit. Risk: item 3 (agent instructions).

## Log

L1: Amigo necesito que busques en internet y actualices por completo este proyecto a la ultima versión de Astro, asi mismo, necesito que tomes inspiración al proyecto @template-starter-nextjs que tiene un harness con soporte a Claude Code y OpenCode, la misión es que tu analices ese harness, y crees uno para astro. El otro proyecto tiene varias cosas opinionadas como el flujo de datos, patrones como repository, y screaming architecture, la idea es que verifiques cuales se adapta a Asro, que se mantiene y que no. Mi idea con este template es que se mantenga el stack tecnologico, zod, react, tailwind, typescript, shadcn, y demás, ademas de una capa de testing y storybook. Asi mismo, quiero una propuesta de como vamos a manejar el docs/ para que tenga información organizada y estructurada para que la AI la tome de referencia. Si es necesairo hacer research para busar aptrones y arqutiectura que más se adecue para la creacion de apps web, landings etc para astro hazlo, busca tambien tecnica de prompting para este harness se adapte bien a los modelos de Claude y modelos genericos para OpenCode.
L2: Independent verification passed typecheck, production smoke, Storybook, links and command parity. Live provider sessions not exercised. No remote publication.
