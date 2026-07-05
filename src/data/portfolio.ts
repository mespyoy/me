export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export const personalInfo = {
  name: "Memin",
  title: "全栈开发工程师",
  tagline: "用代码构建优雅的数字体验",
  typingTexts: [
    "全栈开发工程师",
    "UI/UX 设计爱好者",
    "开源贡献者",
    "技术探索者",
  ],
  about: `我是一名充满热情的全栈开发者，专注于创建精美的用户界面和高性能的 Web 应用。
拥有多年的前端和后端开发经验，擅长将复杂的技术问题转化为简洁优雅的解决方案。
热爱开源社区，相信技术能够改变世界。在工作之余，我喜欢探索新技术、阅读和摄影。`,
  email: "hello@memin.dev",
  location: "中国，上海",
  avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20a%20young%20asian%20man%20developer%20confident%20smile%20dark%20background%20studio%20lighting&image_size=square_hd",
};

export const stats: Stat[] = [
  { value: "5+", label: "年开发经验" },
  { value: "50+", label: "完成项目" },
  { value: "30+", label: "满意客户" },
  { value: "1000+", label: "GitHub Stars" },
];

export const skills: Skill[] = [
  { name: "React / Next.js", level: 95, category: "前端开发" },
  { name: "TypeScript", level: 90, category: "前端开发" },
  { name: "Vue.js", level: 85, category: "前端开发" },
  { name: "TailwindCSS", level: 92, category: "前端开发" },
  { name: "Node.js", level: 88, category: "后端开发" },
  { name: "Python", level: 80, category: "后端开发" },
  { name: "PostgreSQL", level: 82, category: "数据库" },
  { name: "MongoDB", level: 78, category: "数据库" },
  { name: "Docker", level: 75, category: "DevOps" },
  { name: "AWS", level: 70, category: "DevOps" },
  { name: "Figma", level: 85, category: "设计" },
  { name: "UI/UX Design", level: 80, category: "设计" },
];

export const projects: Project[] = [
  {
    title: "电商平台",
    description: "基于 Next.js 的现代化电商平台，支持多商户、支付集成、订单管理等完整功能。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20ecommerce%20website%20dashboard%20dark%20theme%20gold%20accents%20ui%20design&image_size=landscape_16_9",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    link: "#",
    github: "#",
  },
  {
    title: "任务管理系统",
    description: "团队协作任务管理工具，支持看板视图、实时协作、文件共享等功能。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=task%20management%20app%20kanban%20board%20dark%20mode%20modern%20interface&image_size=landscape_16_9",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    link: "#",
    github: "#",
  },
  {
    title: "AI 写作助手",
    description: "基于大语言模型的智能写作助手，支持多种文体创作和内容优化。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ai%20writing%20assistant%20app%20interface%20dark%20theme%20futuristic%20design&image_size=landscape_16_9",
    tags: ["React", "Python", "OpenAI", "FastAPI"],
    link: "#",
    github: "#",
  },
  {
    title: "数据可视化平台",
    description: "企业级数据可视化平台，支持多种图表类型、实时数据更新和自定义仪表盘。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20visualization%20dashboard%20charts%20graphs%20dark%20theme%20analytics&image_size=landscape_16_9",
    tags: ["Vue.js", "D3.js", "ECharts", "Node.js"],
    link: "#",
    github: "#",
  },
  {
    title: "社交媒体应用",
    description: "移动优先的社交媒体应用，支持图片分享、实时消息、社区互动等功能。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=social%20media%20app%20mobile%20interface%20dark%20mode%20modern%20design&image_size=landscape_16_9",
    tags: ["React Native", "Firebase", "Redux", "Expo"],
    link: "#",
    github: "#",
  },
  {
    title: "开源组件库",
    description: "高质量的 React UI 组件库，包含 50+ 可复用组件，完善的文档和示例。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ui%20component%20library%20showcase%20dark%20theme%20gold%20elements%20design%20system&image_size=landscape_16_9",
    tags: ["React", "TypeScript", "Storybook", "Rollup"],
    link: "#",
    github: "#",
  },
];

export const navLinks = [
  { name: "首页", href: "#home" },
  { name: "关于", href: "#about" },
  { name: "技能", href: "#skills" },
  { name: "项目", href: "#projects" },
  { name: "联系", href: "#contact" },
];

export const socialLinks = [
  { name: "GitHub", icon: "github", url: "https://github.com" },
  { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com" },
  { name: "Twitter", icon: "twitter", url: "https://twitter.com" },
  { name: "Email", icon: "mail", url: "mailto:hello@memin.dev" },
];
