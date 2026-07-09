## 1. 架构设计

```mermaid
graph TD
    subgraph "前端层"
        A["React 18 + Vite"]
        B["TailwindCSS 3"]
        C["React Router"]
        D["Framer Motion"]
    end
    subgraph "数据层"
        E["Mock 数据 (JSON/JS Objects)"]
    end
    subgraph "构建部署"
        F["Vite Build"]
        G["静态资源托管"]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    F --> G
```

## 2. 技术选型说明
- **前端框架**：React@18 + TypeScript + Vite@5
- **样式方案**：TailwindCSS@3 + CSS 变量
- **动画库**：Framer Motion
- **路由**：React Router DOM@6
- **图标**：Lucide React
- **初始化工具**：Vite 官方模板
- **后端**：无（纯前端静态站点）
- **数据库**：无（使用 Mock 数据）

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页 - 单页式滚动浏览所有模块 |

## 4. 数据模型

### 4.1 项目数据
```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: 'web' | 'mobile' | 'design' | 'other';
  link?: string;
  github?: string;
}
```

### 4.2 技能数据
```typescript
interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'design' | 'tools';
  icon: string;
}
```

### 4.3 经历数据
```typescript
interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  type: 'work' | 'education';
}
```

## 5. 项目目录结构
```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── ProjectCard.tsx
│       ├── SkillBar.tsx
│       └── TimelineItem.tsx
├── data/
│   ├── projects.ts
│   ├── skills.ts
│   └── experience.ts
├── hooks/
│   └── useScrollAnimation.ts
├── App.tsx
├── main.tsx
└── index.css
```
