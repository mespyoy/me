export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  tags: string[];
  category: string;
  year: string;
  role: string;
  results: { label: string; value: string }[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Lumina Design System",
    description: "为金融科技公司打造的企业级设计系统，覆盖 200+ 组件。",
    fullDescription:
      "Lumina 是一个为金融科技领域量身定制的设计系统，旨在解决产品团队在设计一致性、开发效率和用户体验方面的挑战。通过建立完整的设计令牌、组件库和使用规范，帮助团队将界面开发效率提升了 40%，同时显著提升了产品的视觉一致性和用户满意度。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20finance%20design%20system%20dashboard%20dark%20theme%20elegant%20ui%20components&image_size=landscape_16_9",
    tags: ["Design System", "React", "TypeScript", "Figma"],
    category: "Web App",
    year: "2024",
    role: "Lead Designer & Developer",
    results: [
      { label: "组件数量", value: "200+" },
      { label: "效率提升", value: "40%" },
      { label: "团队采用", value: "12 支" },
    ],
  },
  {
    id: "2",
    title: "Echo Music Player",
    description: "沉浸式音乐播放器应用，探索音频可视化的无限可能。",
    fullDescription:
      "Echo 是一款专注于音频可视化体验的音乐播放器应用。通过 Web Audio API 和 Canvas 技术，将音乐转化为流动的视觉艺术。应用支持多种可视化模式，包括波形、频谱和粒子系统，用户可以根据音乐风格和个人喜好自由切换。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20player%20app%20interface%20audio%20visualization%20dark%20moody%20neon%20glow%20minimal&image_size=landscape_16_9",
    tags: ["Web Audio", "Canvas", "Animation", "Vue"],
    category: "Web App",
    year: "2024",
    role: "Creative Developer",
    results: [
      { label: "可视化模式", value: "8 种" },
      { label: "月活用户", value: "50K+" },
      { label: "平均时长", value: "45min" },
    ],
  },
  {
    id: "3",
    title: "Terra E-commerce",
    description: "高端家居品牌电商平台，融合内容与购物的沉浸式体验。",
    fullDescription:
      "Terra 是一个面向高端家居市场的电商平台，打破传统电商的货架式陈列，采用杂志式内容布局，将产品展示融入生活场景叙事。通过精心策划的视觉内容和流畅的购物流程，创造出兼具灵感激发和便捷购买的独特体验。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20home%20furniture%20ecommerce%20website%20elegant%20editorial%20layout%20warm%20lighting&image_size=landscape_16_9",
    tags: ["Next.js", "E-commerce", "CMS", "Animation"],
    category: "Web Site",
    year: "2023",
    role: "Full-stack Developer",
    results: [
      { label: "转化率提升", value: "35%" },
      { label: "页面停留", value: "+60%" },
      { label: "复购率", value: "28%" },
    ],
  },
  {
    id: "4",
    title: "Pulse Fitness App",
    description: "智能健身追踪应用，个性化训练计划与数据可视化。",
    fullDescription:
      "Pulse 是一款智能健身追踪应用，通过 AI 算法为用户生成个性化训练计划。应用集成了运动数据追踪、营养建议、社交分享等功能，通过精美的数据可视化让用户直观了解自己的健身进度和身体变化。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fitness%20app%20dashboard%20mobile%20interface%20data%20visualization%20charts%20dark%20modern&image_size=portrait_4_3",
    tags: ["React Native", "Data Viz", "AI", "Health"],
    category: "Mobile App",
    year: "2023",
    role: "Mobile Developer",
    results: [
      { label: "App Store 评分", value: "4.8" },
      { label: "下载量", value: "100K+" },
      { label: "日活用户", value: "25K" },
    ],
  },
];
