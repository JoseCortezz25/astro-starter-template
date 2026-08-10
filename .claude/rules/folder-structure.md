---
paths: src/**/*.{ts,tsx,astro}
---

# Folder Structure

Estructura del proyecto basada en **Screaming Architecture + Atomic Design** adaptada para **Astro**.

**Nota**: Este proyecto usa Astro, NO Next.js. No hay carpeta `app/`. El routing es file-based en `src/pages/`.

---

## Estructura completa

```
/src
├── pages/                          # [REQUERIDO] File-based routing de Astro
│   ├── index.astro                 # /
│   ├── about.astro                 # /about
│   ├── blog/
│   │   ├── index.astro             # /blog
│   │   └── [slug].astro            # /blog/:slug (SSG con getStaticPaths)
│   └── api/                        # Endpoints servidor (solo SSR/hybrid)
│       └── contact.ts              # POST /api/contact
│
├── layouts/                        # Templates de página
│   ├── base-layout.astro           # Layout base (html, head, body)
│   └── blog-layout.astro
│
├── components/                     # Componentes UI reutilizables (sin lógica de negocio)
│   ├── ui/                         # shadcn components (generados por CLI — no editar)
│   │   ├── button.tsx
│   │   └── input.tsx
│   ├── atoms/                      # Componentes simples
│   │   ├── logo.astro
│   │   └── badge.tsx
│   ├── molecules/                  # Composición de atoms
│   │   ├── search-bar.tsx
│   │   └── nav-link.astro
│   ├── organisms/                  # Secciones completas
│   │   ├── hero-section.astro
│   │   └── feature-grid.astro
│   └── layout/                     # Estructuras globales
│       ├── site-header.astro
│       └── site-footer.astro
│
├── domains/                        # Lógica de negocio por feature (Screaming Architecture)
│   └── landing/
│       ├── components/
│       │   ├── atoms/
│       │   └── molecules/
│       ├── data/                   # Datos estáticos del dominio
│       │   └── features.ts
│       └── messages.ts
│
├── content.config.ts               # [RESERVADO] Schemas de Content Collections (Astro 6+)
├── content/
│   └── blog/
│       └── first-post.md
│
├── assets/                         # Imágenes (optimizadas por Astro Image)
│   └── hero.png
│
├── styles/
│   └── global.css                  # Tailwind v4 + @theme + shadcn tokens
│
└── lib/
    ├── utils.ts                    # cn() utility
    ├── stores/                     # Nanostores (cross-island state)
    │   └── ui.store.ts
    └── hooks/                      # Hooks React reutilizables
        └── use-media-query.ts
```

---

## Reglas de ubicación

### ¿Dónde va un componente nuevo?

1. ¿Solo HTML estático? → `.astro` file
2. ¿Necesita interactividad? → `.tsx` file con `client:*` en el template que lo use
3. ¿Específico de un dominio? → `src/domains/{domain}/components/{level}/`
4. ¿Reutilizable globalmente? → `src/components/{atoms|molecules|organisms}/`
5. ¿Generado por shadcn CLI? → `src/components/ui/` (no editar manualmente)

### Tabla de referencia rápida

| Tipo                                 | Ubicación                               |
| ------------------------------------ | --------------------------------------- |
| Página / ruta                        | `src/pages/`                            |
| Template de página                   | `src/layouts/`                          |
| Componente shadcn (CLI)              | `src/components/ui/`                    |
| Atom global                          | `src/components/atoms/`                 |
| Molecule global                      | `src/components/molecules/`             |
| Organism global                      | `src/components/organisms/`             |
| Componente de dominio                | `src/domains/{domain}/components/`      |
| Datos estáticos de dominio           | `src/domains/{domain}/data/`            |
| Textos de dominio                    | `src/domains/{domain}/messages.ts`      |
| Hook React de dominio                | `src/domains/{domain}/hooks/`           |
| Hook React reutilizable              | `src/lib/hooks/`                        |
| Nanostore (cross-island state)       | `src/lib/stores/`                       |
| Utilidad pura                        | `src/lib/utils.ts`                      |
| Endpoint servidor                    | `src/pages/api/{name}.ts`               |
| Schema Zod (form)                    | `src/domains/{domain}/{name}.schema.ts` |
| Content collections (config)         | `src/content.config.ts`                 |
| Content collections (data)           | `src/content/`                          |
| Assets optimizados                   | `src/assets/`                           |
| Assets estáticos (sin procesar)      | `public/`                               |

---

## Lo que NO existe en este proyecto (es Astro, no Next.js)

- ❌ `src/app/` — no hay App Router
- ❌ `actions.ts` — no hay Server Actions
- ❌ `use server` / `use client` — directivas de Next.js
- ❌ `getServerSideProps` / `getStaticProps` — API de Next.js
- ❌ `middleware.ts` en raíz — en Astro los middlewares van en `src/middleware.ts`
