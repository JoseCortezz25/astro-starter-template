---
paths: src/**/*.{ts,tsx,astro}
---

# Project Characteristics

## Framework: Astro Islands

Este proyecto usa **Astro** — no Next.js, no Remix. Los patrones de React Server Components, Server Actions, `use client`, y `use server` NO aplican aquí.

### Modelo mental correcto

- `.astro` files → HTML renderizado en servidor, zero JS al cliente
- Componentes React → Islands interactivos, hidratados con `client:*`
- Los islands son **aislados** — no comparten React Context entre sí
- Para estado cross-island → usar **Nanostores** o un componente React padre único

---

## Rendering

El proyecto usa `output: 'static'` por defecto (SSG puro). Cada página se pre-renderiza en build time.

Para páginas dinámicas (SSR on-demand) se debe agregar un adapter:
- `@astrojs/vercel`, `@astrojs/netlify`, `@astrojs/node`
- Y cambiar a `output: 'hybrid'` o `output: 'server'`

---

## Componentes: cuándo usar React vs Astro

| Caso de uso                              | Usar            |
| ---------------------------------------- | --------------- |
| Contenido estático (texto, imágenes)     | `.astro`        |
| Navegación sin estado                    | `.astro`        |
| Layouts y templates                      | `.astro`        |
| Botones / elementos con click handlers   | React `.tsx`    |
| Forms con validación client-side         | React `.tsx`    |
| Animaciones basadas en estado            | React `.tsx`    |
| Componentes de shadcn/ui                 | React `.tsx`    |

---

## State Management

Sin librerías de estado instaladas por defecto. Agregar según necesidad:

| Tipo de estado                        | Solución                              |
| ------------------------------------- | ------------------------------------- |
| Estado local de un island             | `useState` de React                   |
| Estado compartido entre islands       | Nanostores (`pnpm add nanostores`)    |
| Estado de URL / query params          | `Astro.url` + `URLSearchParams`       |
| Cache de requests                     | Fetch nativo en frontmatter           |

**NO instalar** React Query o Zustand salvo necesidad explícita de cliente pesado.

---

## Data Fetching

En Astro, el data fetching principal ocurre en el **frontmatter** de los archivos `.astro` (build time para SSG):

```astro
---
const data = await fetch('https://api.example.com').then(r => r.json());
---
<div>{data.title}</div>
```

Para datos dinámicos post-load (runtime):
- Usar `fetch` nativo dentro de un React island
- O crear un API route en `src/pages/api/` y llamarlo desde el island

---

## Formularios

Sin React Hook Form instalado. Para formularios:

1. **Formularios simples (SSG)**: HTML nativo + `action` a un servicio externo (Formspree, etc.)
2. **Formularios con lógica (SSR/hybrid)**: API route en `src/pages/api/` + `fetch` desde React island

```tsx
// Ejemplo: form en React island
export function ContactForm() {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    await fetch('/api/contact', { method: 'POST', body: formData });
  };
  return <form onSubmit={handleSubmit}>...</form>;
}
```

---

## Arquitectura de Componentes: Atomic Design

Los componentes siguen Atomic Design estrictamente:

- **atoms/**: Componentes simples, un solo propósito (badge, icon-button, logo)
- **molecules/**: Composición de 2-3 atoms (search-bar, form-field, card-header)
- **organisms/**: Secciones completas (hero-section, navbar, feature-grid)
- **layout/**: Estructuras globales (site-header, site-footer)

Regla: Un componente que solo renderiza HTML estático → `.astro`. Un componente que necesita `client:*` → `.tsx`.
