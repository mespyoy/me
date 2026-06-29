## 1. 架构设计

```mermaid
graph TD
    A["前端 React 应用"] --> B["Vite 构建工具"]
    A --> C["TailwindCSS 样式"]
    A --> D["React Router 路由"]
    A --> E["Zustand 状态管理"]
    A --> F["Lucide React 图标"]
    
    style A fill:#1a1a2e,stroke:#d4af37,stroke-width:2px
    style B fill:#16213e,stroke:#d4af37,stroke-width:1px
    style C fill:#16213e,stroke:#d4af37,stroke-width:1px
    style D fill:#16213e,stroke:#d4af37,stroke-width:1px
    style E fill:#16213e,stroke:#d4af37,stroke-width:1px
    style F fill:#16213e,stroke:#d4af37,stroke-width:1px
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：TailwindCSS 3
- **路由管理**：react-router-dom 6
- **状态管理**：zustand
- **图标库**：lucide-react
- **初始化工具**：vite-init
- **后端**：无（纯前端展示型项目，数据使用 mock）

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 首页 —— 个人作品集单页应用主页面 |

## 4. 项目结构

```
src/
├── components/        # 可复用组件
│   ├── Navbar.tsx     # 导航栏
│   ├── Hero.tsx       # Hero 首屏
│   ├── About.tsx      # 关于我
│   ├── Projects.tsx   # 项目作品
│   ├── Skills.tsx     # 技能专长
│   ├── Contact.tsx    # 联系方式
│   └── Footer.tsx     # 页脚
├── hooks/             # 自定义 hooks
│   └── useScrollAnimation.ts  # 滚动动画 hook
├── data/              # Mock 数据
│   └── portfolio.ts   # 作品集数据
├── App.tsx            # 根组件
├── main.tsx           # 入口文件
└── index.css          # 全局样式
```

## 5. 核心技术点

1. **滚动动画**：使用 IntersectionObserver API 实现元素进入视口时的动画触发
2. **打字机效果**：自定义 hook 实现文字逐字显示动画
3. **数字增长动画**：requestAnimationFrame 实现平滑数字递增
4. **响应式设计**：TailwindCSS 断点 + 移动优先（桌面优先）策略
5. **性能优化**：CSS 硬件加速、防抖节流、图片懒加载
