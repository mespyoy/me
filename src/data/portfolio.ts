export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  github?: string;
}

export interface Skill {
  name: string;
  level: number;
  category: "frontend" | "backend" | "design" | "tools";
}

export interface Stat {
  value: number;
  label: string;
  suffix?: string;
}

export const personalInfo = {
  name: "Memin",
  title: "全栈开发工程师 & UI 设计师",
  tagline: "用代码创造优雅的数字体验",
  bio: "我是一名充满热情的全栈开发者，专注于构建现代化的 Web 应用程序。拥有 5 年以上的开发经验，擅长 React、TypeScript 和 Node.js。我相信优秀的产品源于对细节的极致追求和对用户体验的深刻理解。",
  email: "hello@memin.dev",
  location: "上海, 中国",
  avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20professional%20developer%20with%20dark%20hair%20wearing%20a%20black%20turtleneck%20sweater%20dramatic%20lighting%20dark%20background%20studio%20photography&image_size=square_hd",
};

export const stats: Stat[] = [
  { value: 50, label: "完成项目", suffix: "+" },
  { value: 5, label: "年经验" },
  { value: 30, label: "满意客户", suffix: "+" },
  { value: 100, label: "代码提交", suffix: "k+" },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "电商平台重构",
    description: "使用 React 和 Node.js 重构大型电商平台，性能提升 60%，用户转化率提高 35%。",
    tags: ["React", "Node.js", "MongoDB", "Redis"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20ecommerce%20dashboard%20interface%20dark%20theme%20with%20gold%20accents%20luxury%20design%20ui%20ux&image_size=landscape_16_9",
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "AI 写作助手",
    description: "基于大语言模型的智能写作工具，支持多种文体风格，日活用户超过 10 万。",
    tags: ["Next.js", "OpenAI", "TypeScript", "Prisma"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ai%20writing%20assistant%20app%20interface%20dark%20mode%20elegant%20minimal%20gold%20highlights%20modern%20design&image_size=landscape_16_9",
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "数据可视化平台",
    description: "企业级数据分析与可视化平台，支持自定义仪表盘，实时数据流处理。",
    tags: ["Vue", "D3.js", "Python", "WebSocket"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20visualization%20dashboard%20dark%20theme%20charts%20graphs%20analytics%20luxury%20gold%20accents%20ui&image_size=landscape_16_9",
    link: "#",
  },
  {
    id: 4,
    title: "移动端社交应用",
    description: "基于 React Native 的社交应用，支持实时聊天、动态分享，月活用户 50 万+。",
    tags: ["React Native", "Firebase", "Redux", "Socket.io"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20social%20media%20app%20interface%20dark%20mode%20modern%20clean%20design%20gold%20elements&image_size=portrait_4_3",
    link: "#",
    github: "#",
  },
  {
    id: 5,
    title: "在线教育平台",
    description: "全栈在线教育解决方案，包含视频课程、在线考试、学习进度追踪等功能。",
    tags: ["React", "Express", "PostgreSQL", "AWS"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=online%20education%20platform%20dark%20interface%20video%20player%20course%20list%20luxury%20design&image_size=landscape_16_9",
    link: "#",
  },
  {
    id: 6,
    title: "品牌官网设计",
    description: "为奢侈品牌设计开发的官方网站，采用沉浸式视觉体验，斩获多项设计奖。",
    tags: ["Three.js", "GSAP", "WebGL", "Blender"],
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20brand%20website%20dark%20elegant%20gold%20black%20premium%20design%203d%20elements%20editorial&image_size=landscape_16_9",
    link: "#",
  },
];

export const skills: Skill[] = [
  { name: "React / Next.js", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Vue / Nuxt", level: 85, category: "frontend" },
  { name: "TailwindCSS", level: 92, category: "frontend" },
  { name: "Node.js / Express", level: 88, category: "backend" },
  { name: "Python / Django", level: 75, category: "backend" },
  { name: "PostgreSQL / MongoDB", level: 82, category: "backend" },
  { name: "GraphQL / REST API", level: 85, category: "backend" },
  { name: "Figma / Sketch", level: 88, category: "design" },
  { name: "UI/UX Design", level: 85, category: "design" },
  { name: "Motion Design", level: 70, category: "design" },
  { name: "Brand Identity", level: 75, category: "design" },
  { name: "Git / GitHub", level: 95, category: "tools" },
  { name: "Docker / K8s", level: 78, category: "tools" },
  { name: "AWS / Vercel", level: 80, category: "tools" },
  { name: "CI/CD Pipelines", level: 82, category: "tools" },
];

export const skillCategories = [
  { id: "frontend", label: "前端开发" },
  { id: "backend", label: "后端开发" },
  { id: "design", label: "设计能力" },
  { id: "tools", label: "工具链" },
];

export const socialLinks = [
  { name: "GitHub", icon: "github", url: "https://github.com" },
  { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com" },
  { name: "Twitter", icon: "twitter", url: "https://twitter.com" },
  { name: "Dribbble", icon: "dribbble", url: "https://dribbble.com" },
  { name: "Email", icon: "mail", url: "mailto:hello@memin.dev" },
];

export const navLinks = [
  { name: "首页", href: "#home" },
  { name: "关于", href: "#about" },
  { name: "作品", href: "#projects" },
  { name: "技能", href: "#skills" },
  { name: "联系", href: "#contact" },
];
