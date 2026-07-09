# memin — 个人作品集网站

一个现代化、高性能的个人作品集单页网站，采用深色主题设计，融合创意动效与优雅交互。

## ✨ 特性

- 🎨 **精美设计** — 深色主题 + 琥珀金点缀，玻璃拟态卡片，渐变光斑效果
- ⚡ **流畅动效** — Framer Motion 驱动的滚动动画、悬停效果、页面过渡
- 📱 **响应式布局** — 桌面优先设计，完美适配平板和移动端
- 🌙 **暗黑模式** — 护眼深色主题，精心调配的色彩系统
- 🚀 **高性能** — React 18 + Vite 构建，极速加载体验
- ♿ **可访问性** — 语义化 HTML，键盘导航支持

## 🛠️ 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite 6
- **样式**: TailwindCSS 3 + CSS 变量
- **动画**: Framer Motion
- **路由**: React Router DOM 7
- **图标**: Lucide React
- **状态管理**: Zustand

## 📁 项目结构

```
src/
├── components/
│   ├── layout/          # 布局组件 (Navbar, Footer)
│   └── sections/        # 页面区块 (Hero, About, Projects, ...)
├── data/                # Mock 数据
├── hooks/               # 自定义 Hooks
├── pages/               # 页面组件
├── lib/                 # 工具函数
├── App.tsx              # 应用入口
├── main.tsx             # 渲染入口
└── index.css            # 全局样式
```

## 🚀 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm run dev

# 构建生产版本
pnpm run build

# 预览生产构建
pnpm run preview
```

## 📄 页面区块

| 区块 | 说明 |
|------|------|
| Hero | 个人介绍、渐变文字、CTA 按钮 |
| About | 个人简介、数据统计、技能亮点 |
| Projects | 作品展示、分类筛选、项目卡片 |
| Skills | 技能专长、进度条动画 |
| Experience | 工作经历、时间线展示 |
| Contact | 联系表单、社交链接 |

## 🎨 设计理念

- **字体**: Space Grotesk (标题) + JetBrains Mono (正文/代码)
- **主色**: 琥珀金 (#f59e0b) — 象征创意与活力
- **背景**: 深邃藏青 (#020617 → #0f172a) — 营造沉浸感
- **点缀**: 青蓝渐变 (#38bdf8 → #818cf8) — 科技感对比

## 📝 相关文档

- [产品需求文档](.trae/documents/prd-个人作品集网站.md)
- [技术架构文档](.trae/documents/tech-arch-个人作品集网站.md)
