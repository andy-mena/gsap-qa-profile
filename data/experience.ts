export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "work" | "education";
  current?: boolean;
  accent: "yellow" | "pink" | "mint";
  highlights: string[];
  tags: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "ficohsa",
    role: "Certificador de Aplicaciones QA (Servicios Profesionales)",
    organization: "Banco Ficohsa",
    location: "Managua, Nicaragua",
    period: "Agosto 2026 – Actualidad",
    type: "work",
    current: true,
    accent: "yellow",
    highlights: [
      "Certifico mediante pruebas manuales y validación de datos los reportes regulatorios diarios generados por el core bancario COBIS bajo normativas SIBOIF, asegurando la integridad de los módulos.",
      "Automatizo la validación de archivos planos de reportes en formato .txt delimitados por | mediante scripts en Git Bash, optimizando tiempos de revisión y reduciendo errores manuales.",
      "Ejecuto consultas y cruces de información en bases de datos Sybase con SQLDbx para verificar consistencia contable y operativa entre los datos origen de COBIS y los reportes finales.",
      "Documento evidencias de certificación, gestiono incidencias y doy seguimiento a hallazgos junto a desarrollo y negocio mediante Azure.",
    ],
    tags: ["QA Manual", "COBIS", "SIBOIF", "Git Bash", "Sybase / SQLDbx", "Azure"],
  },
  {
    id: "sinsa",
    role: "Ingeniero QA",
    organization: "SINSA",
    location: "Managua, Nicaragua",
    period: "Abril 2025 – Abril 2026",
    type: "work",
    accent: "pink",
    highlights: [
      "Colaboré en la automatización de pruebas de regresión para el sistema de punto de venta (POS) de la compañía.",
      "Participé activamente en el marco de trabajo SCRUM, incluyendo daily stand-ups para seguimiento de objetivos y coordinación con el equipo.",
      "Diseñé detalladamente casos de prueba y casos de uso para múltiples proyectos internos de la organización.",
      "Ejecuté ciclos de pruebas manuales garantizando el cumplimiento de los estándares de calidad definidos.",
      "Documenté y reporté incidencias críticas en JIRA Software realizando el seguimiento completo hasta su resolución.",
    ],
    tags: ["Automatización POS", "Regresión", "SCRUM", "Casos de Prueba", "JIRA"],
  },
  {
    id: "uni",
    role: "Ingeniería en Computación",
    organization: "Universidad Nacional de Ingeniería (UNI)",
    location: "Managua, Nicaragua",
    period: "Mayo 2020 – Noviembre 2026",
    type: "education",
    accent: "mint",
    highlights: [
      "Formación en ingeniería de software, estructuras de datos, bases de datos relacionales/NoSQL y desarrollo web.",
      "Base técnica aplicada al aseguramiento de calidad, automatización de pruebas (Playwright, RestAssured, TestNG) y scripting.",
    ],
    tags: ["Ingeniería en Computación", "Playwright", "RestAssured", "SQL", "TypeScript"],
  },
];
