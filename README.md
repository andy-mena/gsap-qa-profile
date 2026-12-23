# Portafolio — Andy · QA Engineer

Portafolio personal construido con **Next.js 16** (App Router, Turbopack), **Tailwind CSS 4**, **GSAP 3.15** y **Lenis**, preparado para desplegarse en **Vercel**.

## Stack principal

- **Framework:** Next.js 16 (`app/` router) + React 19 + TypeScript
- **Estilos:** Tailwind CSS 4 (tokens en `app/globals.css` bajo `@theme`)
- **Animaciones:** GSAP 3.15 (`useLayoutEffect` + `gsap.context` + `prefers-reduced-motion`) y ScrollTrigger
- **Scroll suave:** Lenis (`components/LenisProvider.tsx` + singleton en `lib/scroll.ts`)
- **Fuentes (`next/font/google`):** Archivo Black, Space Mono, Pixelify Sans, Caveat y Plus Jakarta Sans
- **Gestor de paquetes:** `pnpm@11.11.0`

## Estructura del proyecto

```text
app/
  favicon.ico
  globals.css          # Tokens de tema Tailwind 4 y utilidades personalizadas
  layout.tsx           # Fuentes Google, metadata y LenisProvider
  page.tsx             # Composición principal del portafolio
components/
  Contact.tsx
  Experience.tsx
  Footer.tsx
  Hero.tsx
  LenisProvider.tsx
  Marquee.tsx
  MenuOverlay.tsx
  Navbar.tsx
  Projects.tsx
  Skills.tsx
data/
  contact.ts           # Email, teléfono, redes y ruta al CV
  cv.md                # Borrador del CV en Markdown (no importado por la app)
  experience.ts        # Experiencia profesional
  profile.ts           # Textos del hero y perfil
  projects.ts          # Proyectos destacados y capturas
  skills.ts            # Habilidades técnicas
lib/
  scroll.ts            # Instancia singleton de Lenis
public/
  cv.pdf               # CV descargable servido en /cv.pdf
  projects/
    appbarber.png      # Captura del proyecto AppBarber
```

## Desarrollo local

```bash
pnpm install    # instalar dependencias
pnpm dev        # servidor de desarrollo (Turbopack) en http://localhost:3000
pnpm lint       # análisis estático con ESLint
pnpm build      # build de producción + verificación de tipos
pnpm start      # ejecutar build de producción localmente
```

## Despliegue en Vercel

El proyecto usa la configuración estándar de Next.js 16 (`next.config.ts`) sin requerir exportación estática manual:

1. Importar el repositorio [`andy-mena/gsap-qa-profile`](https://github.com/andy-mena/gsap-qa-profile) en Vercel.
2. Mantener la rama de producción en `main` y la detección automática de Next.js (`pnpm build`).
3. Desplegar; `next/image` y `next/font/google` funcionan de forma nativa en Vercel.

## Personalización

- **Perfil y textos principales:** `data/profile.ts`
- **Experiencia:** `data/experience.ts`
- **Proyectos y capturas:** `data/projects.ts` y `public/projects/`
- **Habilidades:** `data/skills.ts`
- **Contacto y CV:** `data/contact.ts` y `public/cv.pdf`
- **Paleta y fuentes:** `app/globals.css` y `app/layout.tsx`
