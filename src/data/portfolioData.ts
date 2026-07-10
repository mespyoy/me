export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  link?: string;
  github?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
  icon: string;
}

export interface Experience {
  year: string;
  title: string;
  company: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "智能电商平台",
    description: "基于 AI 推荐算法的全栈电商解决方案，支持千万级用户并发访问，集成支付、物流、客服等完整生态。",
    category: "web",
    tags: ["React", "Node.js", "MongoDB", "Redis"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20ecommerce%20platform%20dashboard%20with%20dark%20theme%20and%20orange%20accents%20ui%20design&image_size=landscape_16_9",
    link: "#",
    github: "#",
    featured: true,
  },
  {
    id: 2,
    title: "实时协作白板",
    description: "支持多人实时协作的在线白板工具，基于 WebSocket 实现毫秒级同步，丰富的绘图和标注功能。",
    category: "web",
    tags: ["Vue 3", "TypeScript", "Canvas", "WebSocket"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=real%20time%20collaborative%20whiteboard%20app%20dark%20mode%20modern%20interface&image_size=landscape_16_9",
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "移动端健身 App",
    description: "AI 驱动的个性化健身指导应用，根据用户身体数据和目标智能生成训练计划，实时动作识别纠正。",
    category: "mobile",
    tags: ["React Native", "TensorFlow", "Firebase"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20fitness%20app%20dark%20theme%20workout%20tracking%20interface&image_size=portrait_4_3",
    link: "#",
    featured: true,
  },
  {
    id: 4,
    title: "3D 产品展示平台",
    description: "基于 Three.js 的沉浸式 3D 产品展示平台，支持 360 度产品查看、AR 预览和个性化定制。",
    category: "web",
    tags: ["Three.js", "React", "GLSL", "WebGL"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=3d%20product%20showcase%20website%20dark%20futuristic%20design%20with%20glowing%20elements&image_size=landscape_16_9",
    link: "#",
    github: "#",
  },
  {
    id: 5,
    title: "企业级数据看板",
    description: "面向企业的多维度数据分析看板，支持自定义图表、实时数据更新、智能预警和报表导出。",
    category: "design",
    tags: ["Figma", "D3.js", "ECharts", "Vue"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=enterprise%20data%20dashboard%20dark%20theme%20analytics%20charts%20modern%20ui&image_size=landscape_16_9",
    link: "#",
  },
  {
    id: 6,
    title: "品牌视觉设计",
    description: "为科技初创公司打造的完整品牌视觉系统，包括 Logo 设计、VI 规范、网站和物料设计。",
    category: "design",
    tags: ["Branding", "Logo", "Figma", "Illustrator"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=brand%20identity%20design%20presentation%20logo%20mockup%20minimal%20dark&image_size=landscape_16_9",
    link: "#",
    featured: true,
  },
];

export const skills: Skill[] = [
  { name: "React / Next.js", level: 95, category: "frontend", icon: "Zap" },
  { name: "TypeScript", level: 90, category: "frontend", icon: "Code2" },
  { name: "Vue 3 / Nuxt", level: 85, category: "frontend", icon: "Layout" },
  { name: "Tailwind CSS", level: 92, category: "frontend", icon: "Palette" },
  { name: "Node.js / Express", level: 88, category: "backend", icon: "Server" },
  { name: "Python / Django", level: 80, category: "backend", icon: "Terminal" },
  { name: "PostgreSQL / MongoDB", level: 85, category: "backend", icon: "Database" },
  { name: "Docker / K8s", level: 78, category: "devops", icon: "Box" },
  { name: "Figma / Sketch", level: 88, category: "design", icon: "PenTool" },
  { name: "Three.js / WebGL", level: 75, category: "design", icon: "Boxes" },
];

export const experiences: Experience[] = [
  {
    year: "2023 - 至今",
    title: "高级全栈工程师",
    company: "某知名互联网公司",
    description: "负责核心业务系统的架构设计与开发，带领 8 人团队完成多个重要项目，推动技术栈升级和工程化建设。",
  },
  {
    year: "2021 - 2023",
    title: "前端技术负责人",
    company: "创业公司",
    description: "从零搭建前端技术体系，主导完成从 0 到 1 的产品开发，用户规模突破百万。",
  },
  {
    year: "2019 - 2021",
    title: "全栈开发工程师",
    company: "科技公司",
    description: "参与多个中大型项目的全栈开发，积累了丰富的项目经验和技术沉淀。",
  },
];

export const categories = [
  { id: "all", name: "全部作品" },
  { id: "web", name: "Web 应用" },
  { id: "mobile", name: "移动应用" },
  { id: "design", name: "设计作品" },
];

export const stats = [
  { label: "年开发经验", value: 6, suffix: "+" },
  { label: "完成项目", value: 50, suffix: "+" },
  { label: "满意客户", value: 30, suffix: "+" },
  { label: "代码行数", value: 100000, suffix: "+" },
];

export const navLinks = [
  { id: "home", label: "首页" },
  { id: "about", label: "关于" },
  { id: "portfolio", label: "作品" },
  { id: "skills", label: "技能" },
  { id: "contact", label: "联系" },
];
