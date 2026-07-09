export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  type: "work" | "education";
}

export const experiences: Experience[] = [
  {
    id: "1",
    title: "高级前端工程师",
    company: "Nebula Tech",
    period: "2023 — 至今",
    description:
      "主导公司核心产品的前端架构设计，带领 5 人团队完成多个重要项目。推动组件库建设，提升开发效率 40%。",
    type: "work",
  },
  {
    id: "2",
    title: "全栈开发工程师",
    company: "Aurora Studio",
    period: "2021 — 2023",
    description:
      "负责 SaaS 产品从 0 到 1 的全栈开发，包括 React 前端、Node.js 后端和数据库设计。产品上线后获得 10k+ 付费用户。",
    type: "work",
  },
  {
    id: "3",
    title: "前端开发工程师",
    company: "Prism Digital",
    period: "2019 — 2021",
    description:
      "参与多个大型企业级 Web 应用开发，负责核心模块的功能实现和性能优化。页面加载速度提升 60%。",
    type: "work",
  },
  {
    id: "4",
    title: "计算机科学学士",
    company: "清华大学",
    period: "2015 — 2019",
    description:
      "主修计算机科学与技术，GPA 3.8/4.0。获得国家奖学金，参与多项科研项目，发表论文 2 篇。",
    type: "education",
  },
];
