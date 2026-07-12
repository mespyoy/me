## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React 18 + TypeScript"]
        B["Vite 构建工具"]
        C["Tailwind CSS 样式"]
        D["React Router 路由"]
        E["Zustand 状态管理"]
        F["Lucide React 图标"]
    end
    subgraph "数据层"
        G["Mock 数据 (项目/技能/经历)"]
    end
    subgraph "部署层"
        H["静态资源部署"]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    A --> G
    B --> H
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：Tailwind CSS@3
- **路由管理**：react-router-dom@6
- **状态管理**：zustand
- **图标库**：lucide-react
- **后端**：无（纯前端项目，使用 Mock 数据）
- **数据库**：无

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 首页 - 主视觉、关于我、技能、项目、联系方式 |
| /project/:id | 项目详情页 - 单个项目的完整展示 |
| /about | 关于页 - 个人经历时间线 |

## 4. 项目结构

```
src/
├── components/          # 可复用组件
│   ├── layout/         # 布局组件（Navbar、Footer）
│   ├── hero/           # Hero 区域组件
│   ├── about/          # 关于我组件
│   ├── skills/         # 技能展示组件
│   ├── projects/       # 项目展示组件
│   └── contact/        # 联系方式组件
├── pages/              # 页面组件
│   ├── Home.tsx
│   ├── ProjectDetail.tsx
│   └── About.tsx
├── data/               # Mock 数据
│   ├── projects.ts
│   ├── skills.ts
│   └── experience.ts
├── hooks/              # 自定义 Hooks
│   └── useScrollAnimation.ts
├── store/              # 状态管理
│   └── useAppStore.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 5. 数据模型

### 5.1 项目数据模型

```typescript
interface Project {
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
```

### 5.2 技能数据模型

```typescript
interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'design' | 'tools';
  icon: string;
}
```

### 5.3 经历数据模型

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
