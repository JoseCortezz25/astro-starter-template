# Architecture Patterns

**Arquitectura del proyecto: Astro Islands + Screaming Architecture + Atomic Design.**

---

## 1. Arquitectura General: Astro Islands

### Concepto Central

Astro renderiza **HTML estático en el servidor por defecto**. JavaScript solo llega al cliente donde es estrictamente necesario — los "islands".

```
┌─────────────────────────────────────────────────┐
│              .astro page / layout               │
│         (Server-rendered HTML, 0 JS)            │
│                                                 │
│   ┌──────────────┐    ┌──────────────────────┐  │
│   │  Static HTML │    │   React Island       │  │
│   │  (text, img) │    │   client:load        │  │
│   │   NO JS ✅   │    │   (hydrated, JS) ⚡  │  │
│   └──────────────┘    └──────────────────────┘  │
│                                                 │
│              ┌──────────────────────┐           │
│              │   React Island       │           │
│              │   client:visible     │           │
│              │   (lazy hydration)   │           │
│              └──────────────────────┘           │
└─────────────────────────────────────────────────┘
```

### Regla de Oro

> Si el componente NO necesita interactividad del usuario ni APIs del browser → debe ser HTML estático en un `.astro` file. NO uses React para esto.

---

## 2. Directivas de Hidratación

| Directiva          | Cuándo usar                                          | Comportamiento                       |
| ------------------ | ---------------------------------------------------- | ------------------------------------ |
| `client:load`      | UI crítica que necesita interactividad inmediata     | Hidrata apenas llega el bundle       |
| `client:idle`      | Elementos secundarios interactivos                   | Hidrata cuando el browser está idle  |
| `client:visible`   | Contenido below-the-fold                             | Hidrata al entrar en viewport        |
| `client:media`     | Dependiente del tamaño de pantalla                   | Hidrata solo si media query coincide |
| `client:only`      | Componentes solo-browser (no SSR)                   | Omite SSR completamente              |

```astro
---
import Counter from '@/components/ui/counter.tsx';
import HeavyChart from '@/components/organisms/heavy-chart.tsx';
import MobileMenu from '@/components/organisms/mobile-menu.tsx';
---

<!-- Interactivo de inmediato -->
<Counter client:load />

<!-- Carga lazy al hacer scroll -->
<HeavyChart client:visible />

<!-- Solo en móvil -->
<MobileMenu client:media="(max-width: 768px)" />
```

---

## 3. Regla Crítica: Aislamiento de Islands

**⚠️ CRÍTICO**: Los islands son **completamente aislados**. React Context NO se comparte entre islands distintos.

```astro
<!-- ❌ INCORRECTO: context de CartProvider NO llega a ProductCard -->
<CartProvider client:load />
<ProductCard client:load />  <!-- No tiene acceso al CartContext -->
```

**Solución**: Agrupa componentes que comparten estado en un único componente React padre:

```tsx
// src/components/organisms/shop-section.tsx
export function ShopSection() {
  const [cart, setCart] = useState([]);
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      <ProductCard />
      <CartSummary />
    </CartContext.Provider>
  );
}
```

```astro
<!-- ✅ CORRECTO: un solo island, contexto compartido internamente -->
<ShopSection client:load />
```

---

## 4. Estado Compartido entre Islands

Para estado que **múltiples islands independientes** necesitan leer/escribir, usa **Nanostores**:

```bash
pnpm add nanostores @nanostores/react
```

```typescript
// src/lib/stores/cart.store.ts
import { atom, map } from 'nanostores';

export const cartItems = atom<CartItem[]>([]);
export const isCartOpen = atom(false);
```

```tsx
// Cualquier island puede suscribirse
import { useStore } from '@nanostores/react';
import { cartItems } from '@/lib/stores/cart.store';

export function CartIcon() {
  const items = useStore(cartItems);
  return <span>{items.length}</span>;
}
```

---

## 5. Capas del Proyecto

### Capa 1: Pages (`src/pages/`)

**Responsabilidad**: Routing, layout de página, data fetching a nivel de página.

```astro
---
// src/pages/blog/[slug].astro
import { getCollection } from 'astro:content';
import Layout from '@/layouts/base-layout.astro';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map(post => ({ params: { slug: post.slug }, props: { post } }));
}

const { post } = Astro.props;
---

<Layout title={post.data.title}>
  <article>{/* content */}</article>
</Layout>
```

**Reglas**:
- ✅ Puede importar: layouts, components, domains, lib
- ❌ NO debe contener: lógica de negocio compleja
- Solo `src/pages/` genera rutas

---

### Capa 2: Layouts (`src/layouts/`)

**Responsabilidad**: Templates de página reutilizables (HTML base, head, nav, footer).

```astro
---
// src/layouts/base-layout.astro
interface Props {
  title: string;
  description?: string;
}
const { title, description } = Astro.props;
---
<html lang="en">
  <head>
    <title>{title}</title>
    {description && <meta name="description" content={description} />}
  </head>
  <body>
    <slot />
  </body>
</html>
```

---

### Capa 3: Components (`src/components/`)

**Responsabilidad**: Componentes UI reutilizables sin lógica de negocio.

- `ui/` → shadcn components (generados por CLI, no editar manualmente)
- `atoms/` → componentes simples (logo, badge, icon-button)
- `molecules/` → composición de atoms (search-bar, form-field)
- `organisms/` → composición de molecules (header, hero-section)
- `layout/` → nav, sidebar, footer

**Reglas**:
- ✅ Puede importar: otros components, lib, utils
- ❌ NO importar desde: domains, pages

---

### Capa 4: Domains (`src/domains/`)

**Responsabilidad**: Lógica de negocio encapsulada por feature.

```
src/domains/
└── landing/
    ├── components/
    │   ├── atoms/
    │   └── molecules/
    ├── data/               # Datos estáticos del dominio (no DB queries)
    │   └── features.ts
    └── messages.ts         # Textos del dominio
```

---

### Capa 5: API Routes (`src/pages/api/`)

**Responsabilidad**: Endpoints de servidor (solo en modo SSR/hybrid).

```typescript
// src/pages/api/contact.ts
export async function POST({ request }: { request: Request }) {
  const data = await request.json();
  // Lógica del servidor...
  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

---

### Capa 6: Lib (`src/lib/`)

**Responsabilidad**: Configuraciones, inicializaciones, stores de nanostores, utilidades compartidas.

```
src/lib/
├── utils.ts          # cn() utility (clsx + tailwind-merge)
├── stores/           # Nanostores para cross-island state
│   └── ui.store.ts
└── api.ts            # Cliente API (si aplica)
```

---

## 6. Diagrama de Dependencias

```
pages/         → layouts, components, domains, lib, utils
layouts/       → components, lib, utils
components/    → otros components, lib, utils
domains/       → components, lib, utils
lib/           → utils
utils/         → nada (funciones puras)
pages/api/     → lib, utils (solo SSR mode)
```

---

## 7. Data Fetching

### En Frontmatter (recomendado para SSG)

```astro
---
// Top-level await — data se fetcha en build time
const response = await fetch('https://api.example.com/data');
const data = await response.json();
---
<h1>{data.title}</h1>
```

### Con Content Collections (datos locales tipados)

```astro
---
import { getCollection } from 'astro:content';

const posts = await getCollection('blog');
const recent = posts
  .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
  .slice(0, 5);
---
```

### En Islands React (runtime)

```tsx
// Solo cuando necesitas data dinámica post-load
import { useState, useEffect } from 'react';

export function LiveData() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch('/api/data').then(r => r.json()).then(setData);
  }, []);
  return data ? <div>{data.value}</div> : <Skeleton />;
}
```

---

## 8. Patrones a Evitar

❌ **Usar React donde basta HTML estático**
```astro
<!-- ❌ React island innecesario para contenido estático -->
<StaticTextBlock client:load />

<!-- ✅ Solo .astro -->
<p>Texto estático</p>
```

❌ **`client:load` por defecto sin considerar alternativas**
```astro
<!-- ❌ Carga todo inmediatamente -->
<HeavyWidget client:load />

<!-- ✅ Solo cuando es visible -->
<HeavyWidget client:visible />
```

❌ **Múltiples islands para un flujo que comparte estado**
```astro
<!-- ❌ No pueden compartir contexto React -->
<SearchInput client:load />
<SearchResults client:load />

<!-- ✅ Un solo island padre -->
<SearchFeature client:load />
```
