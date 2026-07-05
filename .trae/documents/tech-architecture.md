## 1. 架构设计

```mermaid
flowchart TB
    A["浏览器"] --> B["React 前端应用"]
    B --> C["组件层"]
    C --> C1["导航栏"]
    C --> C2["英雄区域"]
    C --> C3["关于我"]
    C --> C4["技能展示"]
    C --> C5["项目作品"]
    C --> C6["联系方式"]
    C --> C7["页脚"]
    B --> D["状态管理 Zustand"]
    B --> E["样式 TailwindCSS"]
```

## 2. 技术描述

- 前端：React@18 + TypeScript + TailwindCSS@3 + Vite
- 初始化工具：vite-init
- 后端：无（纯前端静态页面）
- 状态管理：Zustand
- 图标库：lucide-react

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页（单页应用，锚点导航） |

## 4. 项目结构

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── hooks/
│   └── useScrollAnimation.ts
├── data/
│   └── portfolio.ts
├── App.tsx
├── main.tsx
└── index.css
```