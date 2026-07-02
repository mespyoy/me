## 1. 架构设计

```mermaid
graph TD
    A["React 前端应用"] --> B["Vite 构建工具"]
    A --> C["React Router 路由"]
    A --> D["Zustand 状态管理"]
    A --> E["Tailwind CSS 样式"]
    A --> F["Lucide React 图标"]
    G["静态资源"] --> A
```

## 2. 技术描述
- 前端框架：React@18 + TypeScript
- 构建工具：Vite@5
- 路由管理：react-router-dom@6
- 状态管理：zustand
- 样式方案：tailwindcss@3
- 图标库：lucide-react
- 后端：无（纯前端静态站点，使用 mock 数据）

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 首页 - 英雄区域、精选作品、关于简介 |
| /works | 作品页 - 作品网格、分类筛选 |
| /works/:id | 作品详情页 - 单个作品完整展示 |
| /about | 关于页 - 个人介绍、经历时间线 |
| /contact | 联系页 - 联系表单、社交链接 |

## 4. 数据模型

### 4.1 作品数据模型
```typescript
interface Work {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  image: string;
  tags: string[];
  year: string;
  client?: string;
  role?: string;
}
```

### 4.2 经历数据模型
```typescript
interface Experience {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  type: 'work' | 'education';
}
```

### 4.3 技能数据模型
```typescript
interface Skill {
  name: string;
  level: number;
  category: string;
}
```

### 4.4 社交链接数据模型
```typescript
interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
```

## 5. 组件结构

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # 导航栏
│   │   ├── Footer.tsx      # 页脚
│   │   └── Layout.tsx      # 布局容器
│   ├── home/
│   │   ├── Hero.tsx        # 英雄区域
│   │   ├── FeaturedWorks.tsx # 精选作品
│   │   └── AboutPreview.tsx # 关于预览
│   ├── works/
│   │   ├── WorkGrid.tsx    # 作品网格
│   │   ├── WorkCard.tsx    # 作品卡片
│   │   ├── WorkFilter.tsx  # 分类筛选
│   │   └── WorkDetail.tsx  # 作品详情
│   ├── about/
│   │   ├── Profile.tsx     # 个人介绍
│   │   ├── Timeline.tsx    # 时间线
│   │   └── SkillCloud.tsx  # 技能云
│   └── contact/
│       ├── ContactForm.tsx # 联系表单
│       └── SocialLinks.tsx # 社交链接
├── pages/
│   ├── Home.tsx
│   ├── Works.tsx
│   ├── WorkDetail.tsx
│   ├── About.tsx
│   └── Contact.tsx
├── data/
│   ├── works.ts
│   ├── experiences.ts
│   └── skills.ts
├── hooks/
│   └── useScrollAnimation.ts
├── store/
│   └── usePortfolioStore.ts
└── App.tsx
```
