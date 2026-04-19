# Critical Constraints

**Reglas no negociables. Todo agente DEBE leer esto antes de escribir cualquier código.**

---

## Checklist rápido (antes de escribir código)

- [ ] ¿Necesita interactividad? → React island. ¿No? → `.astro` puro.
- [ ] ¿Hidratación? → Usar la directiva mínima (`client:visible` > `client:idle` > `client:load`)
- [ ] ¿Múltiples components con estado compartido? → Un solo island padre
- [ ] ¿Export? → Named export siempre (no default, excepto `getStaticPaths`)
- [ ] ¿Nombres? → kebab-case archivos, camelCase variables, PascalCase componentes
- [ ] ¿Estilos repetidos? → `@apply` en CSS, no clases largas inline
- [ ] ¿Lógica compleja en component? → Extraer a hook o archivo separado

---

## 1. Astro-first: HTML estático por defecto

❌ **NUNCA** crear un componente React para contenido que no necesita interactividad  
✅ **SIEMPRE** empezar con `.astro`. Solo usar React cuando hay interactividad real.

```astro
<!-- ✅ Contenido estático → .astro -->
<section class="py-24">
  <h2>Features</h2>
  <p>Description text here</p>
</section>

<!-- ✅ Necesita clicks/state → React island -->
<Counter client:load />
```

---

## 2. Directiva de hidratación mínima necesaria

❌ **NUNCA** usar `client:load` por defecto para todo  
✅ **SIEMPRE** elegir la directiva menos agresiva que cumpla el requisito

```astro
<!-- ❌ Incorrecto: carga JS inmediato sin necesidad -->
<NewsletterForm client:load />

<!-- ✅ Correcto: hidrata solo cuando es visible -->
<NewsletterForm client:visible />
```

**Jerarquía de preferencia** (de menos a más costoso):
`client:visible` → `client:idle` → `client:load` → `client:only`

---

## 3. Islands aislados — NO comparten React Context

❌ **NUNCA** asumir que dos islands comparten Provider o Context  
✅ **SIEMPRE** envolver en un componente React padre si necesitan compartir estado

```astro
<!-- ❌ CartContext NO se comparte entre estos islands -->
<CartProvider client:load />
<CheckoutButton client:load />

<!-- ✅ Un solo island que los contiene -->
<ShopFeature client:load />
```

---

## 4. Named exports obligatorios

❌ **NUNCA** usar `export default` en componentes, hooks, utils, o stores  
✅ **SIEMPRE** named exports

```tsx
// ❌ INCORRECTO
export default function Button() {}

// ✅ CORRECTO
export function Button() {}
```

**Excepción única**: `getStaticPaths` y configuraciones de Astro/Vitest/Playwright.

---

## 5. No usar `use client` / `use server`

Estas directivas son de **Next.js**, NO de Astro. Usarlas es un error de framework.

- En Astro, la hidratación se controla con `client:*` directives en el template
- No hay Server Actions en Astro — usa API routes en `src/pages/api/`

```astro
<!-- ❌ INCORRECTO — Next.js directive en Astro -->
'use client'

<!-- ✅ CORRECTO — hydration directive de Astro -->
<MyReactComponent client:load />
```

---

## 6. Screaming Architecture — lógica en domains

❌ **NUNCA** mezclar lógica de negocio en `/components` o en el frontmatter de pages  
✅ **SIEMPRE** organizar por feature en `/domains/{domain}/`

```
✅ src/domains/landing/data/features.ts    # Datos del dominio
✅ src/domains/blog/hooks/use-posts.ts     # Lógica del dominio
❌ src/components/FeaturesData.ts          # Datos no van en components
```

---

## 7. Convenciones de nombrado estrictas

```typescript
// ✅ Archivos: kebab-case siempre
// hero-section.astro, search-bar.tsx, use-scroll.ts, ui.store.ts

// ✅ Booleanos: prefijo is/has/should/can
const isLoading = true;
const hasError = false;

// ✅ Event handlers: prefijo handle
const handleSubmit = () => {};

// ✅ Componentes React: PascalCase en definición
export function HeroSection() {}

// ❌ NUNCA
const loading = true;          // Falta prefijo
const submit = () => {};       // Falta "handle"
// HeroSection.tsx             // PascalCase en nombre de archivo
```

---

## 8. TypeScript estricto — sin `any`

❌ **NUNCA** usar tipo `any` explícito  
✅ Tipar props de componentes Astro con `interface Props`

```astro
---
// ✅ Props tipadas en archivos .astro
interface Props {
  title: string;
  description?: string;
  pubDate: Date;
}
const { title, description, pubDate } = Astro.props;
---
```

```tsx
// ✅ Props tipadas en React components
interface ButtonProps {
  label: string;
  onClick: () => void;
  isDisabled?: boolean;
}

export function Button({ label, onClick, isDisabled = false }: ButtonProps) {}
```

---

## 9. Estilos: Tailwind v4 + @apply para repetición

❌ **NUNCA** strings de clases largas repetidas en múltiples lugares  
✅ **SIEMPRE** extraer a `@apply` en CSS cuando se repite 3+ veces

```css
/* ✅ src/styles/components/atoms/button.css */
.btn-primary {
  @apply inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground;
}
```

```astro
<!-- ✅ Mobile-first siempre -->
<div class="w-full md:w-1/2 lg:w-1/3">...</div>
```

---

## 10. Imports: siempre usar alias `@/`

❌ **NUNCA** imports relativos profundos  
✅ Usar alias `@/` que apunta a `./src/`

```typescript
// ✅
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// ❌
import { Button } from '../../../components/ui/button';
```
