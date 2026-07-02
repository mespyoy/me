import type { Work } from "@/types";

export const works: Work[] = [
  {
    id: "1",
    title: "Aurora 品牌重塑",
    category: "品牌设计",
    description: "为北欧生活方式品牌打造全新视觉识别系统",
    fullDescription:
      "Aurora 是一个以北欧设计哲学为核心的生活方式品牌。项目涵盖完整的品牌识别系统设计，包括标志设计、色彩体系、排版规范、包装设计以及数字产品界面。设计灵感来源于北极光的流动形态与北欧自然的极简美学。通过有机曲线与克制的色彩运用，传达出品牌宁静而富有生命力的核心价值。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20nordic%20brand%20identity%20design%20with%20aurora%20borealis%20inspiration%20cream%20background%20editorial%20style&image_size=landscape_4_3",
    tags: ["品牌设计", "标志设计", "包装设计"],
    year: "2024",
    client: "Aurora Living",
    role: "创意总监",
  },
  {
    id: "2",
    title: "Meridian 数字平台",
    category: "网页设计",
    description: "高端地产咨询公司的响应式企业官网",
    fullDescription:
      "为 Meridian 地产咨询公司设计并开发企业官方网站。网站采用编辑式布局，以大尺寸项目图片与优雅的排版构建高端质感。前端使用 React + TypeScript 构建，实现流畅的页面过渡动画与交互体验。项目包含多语言支持、项目筛选系统以及新闻资讯模块。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20real%20estate%20website%20design%20mockup%20editorial%20layout%20sophisticated%20minimalist&image_size=landscape_4_3",
    tags: ["网页设计", "UI/UX", "React"],
    year: "2024",
    client: "Meridian Advisors",
    role: "设计与开发",
  },
  {
    id: "3",
    title: "Solace 移动应用",
    category: "产品设计",
    description: "心理健康冥想应用的完整产品设计",
    fullDescription:
      "Solace 是一款专注于冥想与心理健康的移动应用。产品设计以营造宁静、安全的用户体验为核心目标。界面采用柔和的渐变色彩与有机图形元素，搭配舒缓的动效设计。功能模块包括引导冥想、呼吸练习、睡眠故事和情绪追踪。项目从用户研究到高保真原型，再到设计系统构建，历时六个月。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mental%20health%20meditation%20app%20ui%20design%20soft%20gradient%20calming%20serene%20mobile%20app&image_size=portrait_4_3",
    tags: ["产品设计", "移动应用", "UI/UX"],
    year: "2023",
    client: "Solace Wellness",
    role: "首席产品设计师",
  },
  {
    id: "4",
    title: "Atelier 展览视觉",
    category: "视觉设计",
    description: "当代艺术展览的整体视觉系统设计",
    fullDescription:
      "为 Atelier 当代艺术群展设计完整的视觉识别系统。展览主题为「边界之间」，探讨艺术与日常的模糊地带。视觉设计以错位排版与半透明层叠为核心手法，呼应主题中「之间」的概念。项目涵盖海报、导视系统、展览图录、数字媒体等多种媒介的统一设计。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=contemporary%20art%20exhibition%20poster%20design%20typography%20artistic%20editorial%20avant%20garde&image_size=portrait_4_3",
    tags: ["平面设计", "排版设计", "品牌系统"],
    year: "2023",
    client: "Atelier Gallery",
    role: "视觉设计师",
  },
  {
    id: "5",
    title: "Verdant 电商平台",
    category: "网页设计",
    description: "可持续时尚品牌的电商网站设计与开发",
    fullDescription:
      "Verdant 是一个主打可持续时尚的电商品牌。项目包括品牌视觉优化与电商平台设计开发。网站以沉浸式产品展示与流畅的购物体验为核心，同时强调品牌的环保理念。技术栈采用 Next.js + Shopify，实现高性能与良好的 SEO 表现。特别设计了产品可持续性指标展示模块，帮助消费者做出更明智的选择。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sustainable%20fashion%20ecommerce%20website%20design%20clean%20minimalist%20earth%20tones%20editorial&image_size=landscape_4_3",
    tags: ["电商设计", "网页开发", "Next.js"],
    year: "2023",
    client: "Verdant Apparel",
    role: "设计与前端开发",
  },
  {
    id: "6",
    title: "Echo 播客品牌",
    category: "品牌设计",
    description: "独立文化播客的品牌与视觉系统",
    fullDescription:
      "Echo 是一档关注独立文化与创意人群的播客节目。品牌设计以声音的波形与回声为灵感，创造出富有动感的视觉语言。项目包括标志设计、封面艺术、社交媒体模板、网站设计以及周边产品设计。整体视觉风格复古而不失现代感，与播客的文化调性高度契合。",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=podcast%20brand%20identity%20design%20retro%20cultural%20sound%20wave%20inspired%20warm%20tones&image_size=square_hd",
    tags: ["品牌设计", "播客", "视觉系统"],
    year: "2022",
    client: "Echo Media",
    role: "品牌设计师",
  },
];

export const categories = ["全部", "品牌设计", "网页设计", "产品设计", "视觉设计"];
