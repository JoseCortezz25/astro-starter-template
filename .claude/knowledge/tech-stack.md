# Tech Stack

**Stack completo con versiones, comandos y herramientas.**

---

## 1. Core Technologies

| Technology        | Version    | Purpose                                      |
| ----------------- | ---------- | -------------------------------------------- |
| **Astro**         | `^6.1.8`   | Framework principal — SSG/SSR/Hybrid         |
| **React**         | `^19.2.5`  | UI library para islands interactivos         |
| **@astrojs/react**| `^5.0.3`   | Integración oficial React para Astro         |
| **TypeScript**    | strict     | Tipado estático                              |
| **Node.js**       | `>=22.12.0`| Runtime                                      |

### Package Manager

**pnpm** — único gestor de paquetes del proyecto.

```bash
pnpm install          # Instalar dependencias
pnpm add <pkg>        # Agregar dependencia
pnpm add -D <pkg>     # Agregar dev dependency
pnpm dlx <cmd>        # Ejecutar binario sin instalar
```

---

## 2. UI y Estilos

| Library                      | Version   | Purpose                                     |
| ---------------------------- | --------- | ------------------------------------------- |
| **Tailwind CSS**             | `^4.2.2`  | Utility-first CSS (sin tailwind.config.js)  |
| **@tailwindcss/vite**        | `^4.2.2`  | Plugin Vite para Tailwind v4                |
| **shadcn/ui**                | `latest`  | Componentes React accesibles (Base + Nova)  |
| **@base-ui/react**           | `latest`  | Primitivas UI sin estilos (base de shadcn)  |
| **class-variance-authority** | `latest`  | Gestión de variantes de componentes         |
| **clsx + tailwind-merge**    | `latest`  | Utilidad `cn()` para combinar clases        |
| **Lucide Icons**             | `latest`  | Librería de iconos (configurada en shadcn)  |
| **@fontsource-variable/geist**| `latest` | Fuente Geist Variable                       |
| **tw-animate-css**           | `latest`  | Animaciones CSS para Tailwind               |

### Tailwind v4 — diferencias clave con v3

- **Sin `tailwind.config.js`** — configuración 100% en CSS
- Directiva `@theme` para tokens personalizados
- Directiva `@custom-variant` para variantes (ej: dark mode)
- Import directo: `@import "tailwindcss"`

```css
/* src/styles/global.css */
@import "tailwindcss";

@theme inline {
  --color-primary: oklch(0.205 0 0);
  --font-sans: 'Geist Variable', sans-serif;
}

@custom-variant dark (&:is(.dark *));
```

### shadcn/ui en este proyecto

- **Style**: `base-nova` (no Radix UI — usa `@base-ui/react`)
- **Alias**: `@/components/ui`
- **Tokens**: CSS variables en `src/styles/global.css`
- **RSC**: `false` (no aplica en Astro)

```bash
# Agregar componentes
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add input
pnpm dlx shadcn@latest add dialog
```

---

## 3. Astro Configuration

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()]
  }
});
```

**Output modes**:

| Mode         | Uso                                     |
| ------------ | --------------------------------------- |
| `static`     | Default — SSG puro, hosting estático    |
| `server`     | SSR completo — requiere adapter         |
| `hybrid`     | Mix estático + SSR por página           |

---

## 4. TypeScript

```json
// tsconfig.json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "react",
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

**Import alias**: `@/` → `./src/`

---

## 5. Testing

| Library        | Version  | Purpose                          |
| -------------- | -------- | -------------------------------- |
| **Vitest**     | `latest` | Unit + integration tests         |
| **Playwright** | `latest` | E2E en browser real              |

```typescript
// vitest.config.ts
import { getViteConfig } from 'astro/config';

export default getViteConfig({
  test: {
    globals: true,
    environment: 'jsdom',
  },
});
```

```bash
pnpm test           # Unit tests
pnpm test:e2e       # E2E tests con Playwright
```

---

## 6. Development Commands

```bash
pnpm dev            # Dev server (http://localhost:4321)
pnpm build          # Build de producción
pnpm preview        # Preview del build

pnpm dlx shadcn@latest add <component>   # Agregar componente shadcn
pnpm astro add <integration>             # Agregar integración Astro
pnpm astro check                         # TypeScript check en archivos .astro
```
