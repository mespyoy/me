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
    company: "Lumina Tech",
    period: "2023 — 至今",
    description:
      "负责企业级 SaaS 产品的前端架构设计与核心功能开发，主导设计系统建设，带领 5 人团队完成多个重要项目交付。",
    type: "work",
  },
  {
    id: "2",
    title: "全栈开发工程师",
    company: "Terra Studio",
    period: "2021 — 2023",
    description:
      "参与多个高端品牌电商项目的全栈开发，负责前端架构选型和核心交互实现，与设计团队紧密协作打造沉浸式用户体验。",
    type: "work",
  },
  {
    id: "3",
    title: "前端开发工程师",
    company: "Echo Labs",
    period: "2019 — 2021",
    description:
      "负责音乐创作工具的前端开发，深入研究 Web Audio API 和 Canvas 可视化技术，积累了丰富的创意编程经验。",
    type: "work",
  },
  {
    id: "4",
    title: "计算机科学与技术 学士",
    company: "清华大学",
    period: "2015 — 2019",
    description:
      "主修计算机科学，辅修数字媒体艺术。在校期间参与多个开源项目，获得校级创新创业大赛一等奖。",
    type: "education",
  },
];
