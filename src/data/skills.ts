export interface Skill {
  name: string;
  level: number;
  category: "frontend" | "backend" | "design" | "tools";
}

export const skills: Skill[] = [
  { name: "React / Next.js", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Vue / Nuxt", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 92, category: "frontend" },
  { name: "Three.js / WebGL", level: 75, category: "frontend" },
  { name: "Node.js / Express", level: 82, category: "backend" },
  { name: "PostgreSQL", level: 78, category: "backend" },
  { name: "GraphQL", level: 72, category: "backend" },
  { name: "Figma", level: 88, category: "design" },
  { name: "Motion Design", level: 75, category: "design" },
  { name: "Design System", level: 90, category: "design" },
  { name: "Git / CI-CD", level: 85, category: "tools" },
  { name: "Docker", level: 70, category: "tools" },
  { name: "Testing", level: 78, category: "tools" },
];

export const skillCategories = [
  { key: "frontend", label: "前端开发" },
  { key: "backend", label: "后端开发" },
  { key: "design", label: "设计能力" },
  { key: "tools", label: "工具链" },
] as const;
