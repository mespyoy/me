export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: "web" | "mobile" | "design" | "other";
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Nebula Dashboard",
    description: "一个现代化的数据可视化仪表盘，支持实时数据流和交互式图表分析。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20dark%20data%20dashboard%20with%20charts%20and%20graphs%20ui%20design&image_size=landscape_16_9",
    tags: ["React", "TypeScript", "D3.js", "TailwindCSS"],
    category: "web",
    link: "#",
    github: "#",
  },
  {
    id: "2",
    title: "Aurora Mobile App",
    description: "一款关注用户健康的移动应用，集成运动追踪、饮食记录和睡眠分析功能。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20mobile%20app%20health%20fitness%20ui%20design%20dark%20theme&image_size=portrait_4_3",
    tags: ["React Native", "Firebase", "Redux"],
    category: "mobile",
    link: "#",
  },
  {
    id: "3",
    title: "Prism Design System",
    description: "一套完整的企业级设计系统，包含 80+ 组件和详尽的设计规范文档。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=design%20system%20ui%20components%20library%20showcase%20clean%20modern&image_size=landscape_16_9",
    tags: ["Figma", "Design Tokens", "Storybook"],
    category: "design",
    link: "#",
  },
  {
    id: "4",
    title: "Echo Music Player",
    description: "沉浸式音乐播放器，具有动态可视化效果和智能推荐算法。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20player%20app%20interface%20with%20audio%20visualizer%20dark%20neon&image_size=landscape_16_9",
    tags: ["Vue", "Web Audio API", "Canvas"],
    category: "web",
    github: "#",
  },
  {
    id: "5",
    title: "Terra E-commerce",
    description: "跨境电商平台，支持多语言、多货币和全球物流追踪。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ecommerce%20website%20product%20page%20modern%20clean%20dark%20mode&image_size=landscape_16_9",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    category: "web",
    link: "#",
  },
  {
    id: "6",
    title: "Lumen Brand Identity",
    description: "科技初创公司品牌视觉识别系统设计，包含 Logo、VI 和营销物料。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=brand%20identity%20design%20logo%20mockup%20minimal%20modern%20tech&image_size=landscape_16_9",
    tags: ["Branding", "Illustrator", "Logo Design"],
    category: "design",
    link: "#",
  },
];
