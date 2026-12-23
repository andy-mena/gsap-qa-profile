/**
 * ============================================================================
 * GUÍA PARA REEMPLAZAR CON PROYECTOS REALES
 * ============================================================================
 * 1. Capturas de pantalla (`image`):
 *    - Guarda las imágenes en `public/projects/` (ej. `public/projects/mi-app.png`).
 *    - Relación de aspecto recomendada: 16:10 o 16:9 (mínimo 1200x750 px).
 *    - Referéncialas en `image` como `"/projects/mi-app.png"`.
 *    - Si omites `image` (o es `undefined`), se renderiza un placeholder visual
 *      automático indicando dónde colocar la captura.
 *
 * 2. Enlaces (`url`, `ctaLabel`, `repoUrl`):
 *    - `url`: enlace principal (demo en vivo, caso de estudio o repositorio).
 *      Mientras uses datos de prueba déjalo en `"#"`.
 *    - `ctaLabel` (opcional): texto del enlace principal (default: "VER PROYECTO").
 *    - `repoUrl` (opcional): enlace secundario al código fuente en GitHub/GitLab.
 *
 * 3. Colores de pestaña (`tabAccent`):
 *    - Controla el color de la pestaña cuando NO está activa:
 *      "blue" | "yellow" | "pink" | "mint"
 *    - Cuando la pestaña está activa, toma automáticamente el fondo oscuro
 *      de la carpeta (`bg-ink`) para integrarse con el panel principal.
 *
 * 4. Nota: Esta sección omite fechas intencionalmente.
 * ============================================================================
 */

export type ProjectTabAccent = "blue" | "yellow" | "pink" | "mint";

export type Project = {
  /** Identificador único (usado como key y para accesibilidad aria-controls). */
  id: string;
  /** Etiqueta corta de la pestaña superior (ej. "PROYECTO 01"). */
  tabLabel: string;
  /** Título principal del proyecto. */
  title: string;
  /** Resumen breve (1 a 3 líneas) del objetivo o impacto del proyecto. */
  description: string;
  /** Etiquetas de tecnología o categoría mostradas abajo a la izquierda (2 a 4 tags). */
  tags: string[];
  /** Color de la pestaña cuando está inactiva dentro de la paleta Notebook Playful. */
  tabAccent: ProjectTabAccent;
  /** Marca el proyecto como en espera / próximamente a agregar. */
  comingSoon?: boolean;
  /** URL principal del proyecto (demo, reporte o repositorio). Opcional si está en espera. */
  url?: string;
  /** Texto opcional del enlace principal (por defecto "VER PROYECTO"). */
  ctaLabel?: string;
  /** URL opcional al repositorio de código fuente (se muestra junto al CTA si se define). */
  repoUrl?: string;
  /** Ruta relativa a `public/` de la captura (ej. "/projects/ecommerce-e2e.png"). Opcional. */
  image?: string;
  /** Texto alternativo accesible para la captura del proyecto. */
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    id: "appbarber-e2e",
    tabLabel: "PROYECTO 01",
    title: "AppBarber: FullStack & E2E Testing",
    description:
      "Suite de pruebas end-to-end para flujo de reservas de citas en appbarber.com, incluyendo login, selección de servicios.",
    tags: ["Playwright", "TypeScript", "CI/CD", "E2E"],
    tabAccent: "blue",
    url: "https://appbarber-staging.onrender.com/app",
    ctaLabel: "VER PROYECTO",
    repoUrl: "https://github.com/andy-mena/AppBarber-2.0/tree/develop",
    image: "/projects/appbarber.png",
    imageAlt: "Captura del reporte de pruebas E2E para AppBarber",
  },
  {
    id: "coming-soon-02",
    tabLabel: "PROYECTO 02",
    title: "Próximo proyecto en preparación",
    description:
      "Este espacio está reservado para un nuevo caso práctico de QA y automatización que se agregará próximamente.",
    tags: ["Próximamente", "En espera"],
    tabAccent: "yellow",
    comingSoon: true,
  },
  {
    id: "coming-soon-03",
    tabLabel: "PROYECTO 03",
    title: "Próximo proyecto en preparación",
    description:
      "Este espacio está reservado para un nuevo proyecto de validación de datos y scripting que se agregará próximamente.",
    tags: ["Próximamente", "En espera"],
    tabAccent: "pink",
    comingSoon: true,
  },
  {
    id: "coming-soon-04",
    tabLabel: "PROYECTO 04",
    title: "Próximo proyecto en preparación",
    description:
      "Este espacio está reservado para un nuevo proyecto de pruebas de API y backend que se agregará próximamente.",
    tags: ["Próximamente", "En espera"],
    tabAccent: "mint",
    comingSoon: true,
  },
];
