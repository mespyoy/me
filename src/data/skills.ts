export interface Skill {
  name: string;
  level: number;
  category: "frontend" | "backend" | "design" | "tools";
}

export const skills: Skill[] = [
  { name: "React / Next.js", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Vue / Nuxt", level: 85, category: "frontend" },
  { name: "TailwindCSS", level: 92, category: "frontend" },
  { name: "Framer Motion", level: 88, category: "frontend" },
  { name: "Node.js / Express", level: 82, category: "backend" },
  { name: "PostgreSQL / MongoDB", level: 78, category: "backend" },
  { name: "GraphQL", level: 75, category: "backend" },
  { name: "Figma", level: 88, category: "design" },
  { name: "UI/UX Design", level: 85, category: "design" },
  { name: "Motion Design", level: 72, category: "design" },
  { name: "Git / GitHub", level: 90, category: "tools" },
  { name: "Docker / CI-CD", level: 76, category: "tools" },
  { name: "AWS / Vercel", level: 74, category: "tools" },
];

export const skillCategories: Record<Skill["category"], string> = {
  frontend: "前端开发",
  backend: "后端开发",
  design: "设计能力",
  tools: "工具与运维",
};
