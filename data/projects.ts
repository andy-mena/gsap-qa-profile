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
  /** URL principal del proyecto (demo, reporte o repositorio). Usa "#" en datos de prueba. */
  url: string;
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
    id: "ecommerce-e2e",
    tabLabel: "PROYECTO 01",
    title: "E2E Suite: E-commerce",
    description:
      "Suite de pruebas end-to-end para flujos críticos de compra, carrito y checkout. Ejecución automatizada en CI/CD con reportes visuales y trazas ante fallos.",
    tags: ["Playwright", "TypeScript", "CI/CD", "E2E"],
    tabAccent: "blue",
    url: "#",
    ctaLabel: "VER PROYECTO",
    // repoUrl: "https://github.com/usuario/ecommerce-e2e",
    // image: "/projects/ecommerce-e2e.png",
    // imageAlt: "Captura del reporte de pruebas E2E para e-commerce",
  },
  {
    id: "qa-saas-platform",
    tabLabel: "PROYECTO 02",
    title: "QA Platform: SaaS B2B",
    description:
      "Estrategia integral de aseguramiento de calidad para plataforma multi-tenant: smoke tests por deploy, regresión semanal y trazabilidad de defectos.",
    tags: ["Cypress", "TestRail", "Jira", "Regression"],
    tabAccent: "yellow",
    url: "#",
    ctaLabel: "VER PROYECTO",
    // repoUrl: "https://github.com/usuario/qa-saas-platform",
    // image: "/projects/qa-saas-platform.png",
    // imageAlt: "Tablero de cobertura y ejecución de pruebas en SaaS B2B",
  },
  {
    id: "regulatory-validator",
    tabLabel: "PROYECTO 03",
    title: "Validador Regulatorio",
    description:
      "Automatización en Bash y SQL para validar estructura, delimitadores y consistencia contable de archivos planos frente a registros de base de datos.",
    tags: ["Git Bash", "Sybase SQL", "Data QA", "Automatización"],
    tabAccent: "pink",
    url: "#",
    ctaLabel: "VER PROYECTO",
    // repoUrl: "https://github.com/usuario/regulatory-validator",
    // image: "/projects/regulatory-validator.png",
    // imageAlt: "Salida de script validador de archivos planos y cruces SQL",
  },
  {
    id: "api-performance-monitor",
    tabLabel: "PROYECTO 04",
    title: "API & Smoke Monitor",
    description:
      "Colección automatizada de pruebas de contrato, latencia y disponibilidad para endpoints REST críticos con alertas tempranas y métricas de respuesta.",
    tags: ["RestAssured", "Postman", "k6", "API Testing"],
    tabAccent: "mint",
    url: "#",
    ctaLabel: "VER PROYECTO",
    // repoUrl: "https://github.com/usuario/api-performance-monitor",
    // image: "/projects/api-performance-monitor.png",
    // imageAlt: "Métricas de latencia y validación de contratos REST",
  },
];
