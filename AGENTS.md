<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portafolio Brutal QA

Portafolio estático Next.js 16 (App Router, Turbopack) + Tailwind CSS 4 + GSAP 3.15 + Lenis, con estética brutalista (bordes 3px, sombras duras `brutal-shadow`, colores `paper/ink/blood/cobalt/chrome`).

## Comandos

```bash
pnpm dev        # servidor dev (Turbopack)
pnpm lint       # eslint (flat config)
pnpm build      # build estático + typecheck
```

## Convenciones verificadas

- **Tailwind 4, sin `tailwind.config.ts`**: los tokens viven en `app/globals.css` bajo `@theme` (colores `--color-*`, fuentes `--font-display`/`--font-mono`) y las sombras duras como `@utility brutal-shadow`. Para cambiar la paleta o fuentes, editar ahí, no crear un config.
- **Fuentes**: Archivo Black (display) y Space Mono vía `next/font/google` en `app/layout.tsx`; las variables CSS las consume el `@theme`.
- **GSAP**: nunca `gsap.registerPlugin` en el módulo; cada componente cliente usa `useLayoutEffect` + `gsap.context(fn, ref)` con revert en cleanup, y todas las animaciones van dentro de `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. Patrón de referencia: `components/Hero.tsx`.
- **Lenis**: se inicializa una sola vez en `components/LenisProvider.tsx` (client provider en el layout), sincronizado con `gsap.ticker` y `ScrollTrigger.update`. Si algo necesita parar/arrancar el scroll (ej. menú abierto), usar `getLenis()`/`setLenis()` de `lib/scroll.ts` — hay una instancia singleton.
- **Anclas de sección**: ids `inicio/proyectos/skills/contacto` con `scroll-mt-20` (nav fija). El menú overlay (`MenuOverlay.tsx`) anima `clip-path` con timeline paused que se hace `play()`/`reverse()` según el estado. Importante: el estado inicial de `clip-path` va como **estilo inline** (no solo como `tl.set()`), porque una timeline pausada no renderiza su primer frame y el overlay quedaría visible cubriendo la página.
- **Componentes con selectores GSAP**: los elementos animados por clase (`.hero-line-inner`, `.menu-link`, `.skill-bar`) están dentro del scope del `gsap.context` del propio componente — mantenerlos ahí si se reutilizan.
- **Datos del usuario**: `data/projects.ts` (proyectos) y `data/contact.ts` (email, GitHub, LinkedIn) son los únicos archivos con contenido personal. Todo lo demás es copy de relleno.
- **Reduced motion**: `LenisProvider` y todas las animaciones se desactivan con `prefers-reduced-motion`; el contenido queda visible por defecto (los estados iniciales los pone GSAP, no CSS).

