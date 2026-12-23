export type SkillCategory = "QA" | "CORE" | "DATA" | "DEV" | "DEVOPS";

export type SkillItem = {
  name: string;
  category: SkillCategory;
};

export const SKILLS: SkillItem[] = [
  { name: "QA Manual & Certificación SIBOIF", category: "QA" },
  { name: "Playwright", category: "QA" },
  { name: "Java", category: "DEV" },
  { name: "TestNG & RestAssured", category: "QA" },
  { name: "Diseño de Casos de Prueba", category: "QA" },
  { name: "Jira & Azure", category: "QA" },
  { name: "Allure Report", category: "QA" },
  { name: "COBIS & Git Bash Scripting", category: "CORE" },
  { name: "Sybase (SQLDbx) & SQL", category: "DATA" },
  { name: "MySQL / PostgreSQL / MongoDB", category: "DATA" },
  { name: "TypeScript / Next.js / NestJS", category: "DEV" },
  { name: "Git / GitHub Actions / Docker / Jenkins", category: "DEVOPS" },
];
