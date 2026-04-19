# File Structure

**Estructura de carpetas y convenciones de nombrado — Astro + Screaming Architecture + Atomic Design.**

---

## 1. Estructura del Proyecto

```
/
├── src/
│   ├── pages/              # [REQUERIDO] Routing file-based
│   │   ├── index.astro     # /
│   │   ├── about.astro     # /about
│   │   ├── blog/
│   │   │   └── [slug].astro  # /blog/:slug (rutas dinámicas)
│   │   └── api/            # Endpoints de servidor (SSR/hybrid)
│   │       └── contact.ts
│   │
│   ├── layouts/            # Templates de página reutilizables
│   │   ├── base-layout.astro
│   │   └── blog-layout.astro
│   │
│   ├── components/         # Componentes UI reutilizables
│   │   ├── ui/             # shadcn/ui (generados por CLI)
│   │   │   ├── button.tsx
│   │   │   └── input.tsx
│   │   ├── atoms/          # Componentes simples
│   │   │   ├── logo.astro
│   │   │   └── badge.tsx
│   │   ├── molecules/      # Composición de atoms
│   │   │   └── search-bar.tsx
│   │   ├── organisms/      # Composición de molecules
│   │   │   ├── navbar.astro
│   │   │   └── hero-section.astro
│   │   └── layout/         # Nav, footer, sidebar globales
│   │       ├── site-header.astro
│   │       └── site-footer.astro
│   │
│   ├── domains/            # Lógica de negocio por feature
│   │   └── landing/
│   │       ├── components/
│   │       │   ├── atoms/
│   │       │   └── molecules/
│   │       ├── data/       # Datos estáticos del dominio
│   │       │   └── features.ts
│   │       └── messages.ts
│   │
│   ├── content/            # [RESERVADO] Content Collections
│   │   ├── config.ts       # Schemas de colecciones
│   │   └── blog/
│   │       └── first-post.md
│   │
│   ├── assets/             # Imágenes y assets optimizados
│   │   └── hero.png
│   │
│   ├── styles/
│   │   └── global.css      # Tailwind v4 + tokens + shadcn
│   │
│   └── lib/
│       ├── utils.ts        # cn() utility
│       └── stores/         # Nanostores (cross-island state)
│           └── ui.store.ts
│
├── public/                 # Assets estáticos sin procesar
│   ├── favicon.svg
│   └── favicon.ico
│
├── astro.config.mjs
├── tsconfig.json
├── components.json         # Configuración shadcn
└── package.json
```

---

## 2. Naming Conventions por tipo de archivo

### Archivos Astro (`.astro`)
**kebab-case** — siempre

```
✅ hero-section.astro
✅ base-layout.astro
✅ site-header.astro
❌ HeroSection.astro
❌ heroSection.astro
```

### Componentes React (`.tsx`)
**kebab-case** — siempre

```
✅ search-bar.tsx
✅ counter.tsx
✅ interactive-menu.tsx
❌ SearchBar.tsx
❌ searchBar.tsx
```

### Hooks
**`use-{name}.ts`** — prefix `use-` obligatorio

```
✅ use-scroll-position.ts
✅ use-media-query.ts
❌ useScrollPosition.ts
❌ scroll-position.ts
```

### Stores (Nanostores)
**`{name}.store.ts`** — suffix `.store` obligatorio

```
✅ ui.store.ts
✅ cart.store.ts
❌ uiStore.ts
❌ store-ui.ts
```

### Schemas (Zod / Content Collections)
**`{name}.schema.ts`** o `config.ts` para content collections

```
✅ contact.schema.ts
✅ src/content/config.ts
❌ contactSchema.ts
```

### Utilidades
**`{name}.ts`** descriptivo, sin sufijo innecesario

```
✅ format-date.ts
✅ validate-email.ts
❌ dateUtils.ts
❌ helpers.ts
```

---

## 3. Import Alias

**Siempre usar `@/`** — nunca imports relativos profundos.

```typescript
// ✅ Correcto
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { landingMessages } from '@/domains/landing/messages';

// ❌ Incorrecto
import { Button } from '../../../../components/ui/button';
```

**Excepción aceptada**: imports dentro de la misma carpeta/dominio.

```typescript
// ✅ OK — mismo dominio
import { heroMessages } from '../messages';
```

---

## 4. Extensiones de archivo

| Tipo de componente                   | Extensión |
| ------------------------------------ | --------- |
| Componente solo presentacional       | `.astro`  |
| Componente React (interactivo)       | `.tsx`    |
| Lógica pura (hooks, utils, stores)   | `.ts`     |
| API routes (endpoints)               | `.ts`     |
| Content collection config            | `.ts`     |

**Regla**: Si un componente NO necesita `client:*` hydration, escríbelo como `.astro`, no `.tsx`.

---

## 5. Páginas y Routing

Astro genera rutas automáticamente de `src/pages/`:

| Archivo                          | Ruta generada          |
| -------------------------------- | ---------------------- |
| `src/pages/index.astro`          | `/`                    |
| `src/pages/about.astro`          | `/about`               |
| `src/pages/blog/index.astro`     | `/blog`                |
| `src/pages/blog/[slug].astro`    | `/blog/:slug`          |
| `src/pages/docs/[...slug].astro` | `/docs/*` (any depth)  |
| `src/pages/api/contact.ts`       | `/api/contact` (endpoint) |

---

## 6. Content Collections

Solo para datos estructurados (blog posts, docs, etc.).

```typescript
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    author: z.string(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
```

```astro
---
import { getCollection } from 'astro:content';
const posts = await getCollection('blog');
---
```

---

## 7. Dónde va cada tipo de archivo

| Tipo                                  | Ubicación                                   |
| ------------------------------------- | ------------------------------------------- |
| Página / ruta                         | `src/pages/`                                |
| Template de página                    | `src/layouts/`                              |
| Componente shadcn (CLI)               | `src/components/ui/`                        |
| Componente atom (simple, reutilizable)| `src/components/atoms/`                     |
| Componente molecule                   | `src/components/molecules/`                 |
| Componente organism                   | `src/components/organisms/`                 |
| Componente de dominio (atom)          | `src/domains/{domain}/components/atoms/`    |
| Componente de dominio (molecule)      | `src/domains/{domain}/components/molecules/`|
| Datos estáticos de dominio            | `src/domains/{domain}/data/`                |
| Textos del dominio                    | `src/domains/{domain}/messages.ts`          |
| Hook personalizado                    | `src/lib/hooks/` o `src/domains/{d}/hooks/` |
| Nanostores (cross-island)             | `src/lib/stores/`                           |
| Utilidades puras                      | `src/lib/utils.ts` o `src/utils/`           |
| Estilos globales                      | `src/styles/global.css`                     |
| Imágenes (optimizadas por Astro)      | `src/assets/`                               |
| Assets estáticos (no procesados)      | `public/`                                   |
| Content collections                   | `src/content/`                              |
