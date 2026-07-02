import type { Experience, Skill, SocialLink } from "@/types";

export const experiences: Experience[] = [
  {
    id: "1",
    title: "高级设计师",
    organization: "Studio Nord",
    period: "2022 - 至今",
    description:
      "负责品牌与数字产品的整体设计方向，带领四人设计团队完成多个大型项目。建立设计系统，提升团队协作效率。",
    type: "work",
  },
  {
    id: "2",
    title: "产品设计师",
    organization: "Lumen Tech",
    period: "2020 - 2022",
    description:
      "参与多款 SaaS 产品的从 0 到 1 设计，主导用户研究、交互设计与视觉设计工作。与产品和工程团队紧密协作。",
    type: "work",
  },
  {
    id: "3",
    title: "视觉设计师",
    organization: "Atelier Creative",
    period: "2018 - 2020",
    description:
      "服务于多个高端品牌客户，涵盖品牌识别、印刷设计与数字设计。累计完成超过 30 个客户项目。",
    type: "work",
  },
  {
    id: "4",
    title: "视觉传达设计 硕士",
    organization: "中央美术学院",
    period: "2016 - 2018",
    description:
      "专注于平面设计与数字媒体研究，毕业作品获院级优秀作品奖。担任设计学院助教。",
    type: "education",
  },
  {
    id: "5",
    title: "视觉传达设计 学士",
    organization: "中国美术学院",
    period: "2012 - 2016",
    description:
      "系统学习平面设计、排版设计、品牌设计等专业课程。多次获得校级奖学金，毕业设计获优秀评级。",
    type: "education",
  },
];

export const skills: Skill[] = [
  { name: "品牌设计", level: 95, category: "设计" },
  { name: "UI/UX 设计", level: 92, category: "设计" },
  { name: "排版设计", level: 90, category: "设计" },
  { name: "Figma", level: 95, category: "工具" },
  { name: "Adobe Suite", level: 90, category: "工具" },
  { name: "React", level: 80, category: "开发" },
  { name: "TypeScript", level: 75, category: "开发" },
  { name: "Tailwind CSS", level: 85, category: "开发" },
  { name: "动效设计", level: 78, category: "设计" },
  { name: "用户研究", level: 82, category: "设计" },
];

export const socialLinks: SocialLink[] = [
  { platform: "Instagram", url: "#", icon: "instagram" },
  { platform: "Dribbble", url: "#", icon: "dribbble" },
  { platform: "Behance", url: "#", icon: "behance" },
  { platform: "GitHub", url: "#", icon: "github" },
  { platform: "LinkedIn", url: "#", icon: "linkedin" },
  { platform: "Twitter", url: "#", icon: "twitter" },
];
