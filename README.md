

```markdown
# Vercel Proxy

一个基于 Next.js 的 Vercel 代理项目。

## 功能特点

- 使用 Next.js App Router 构建
- 支持 Vercel 平台部署
- 现代化的 React 服务器组件架构

## 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm、yarn 或 pnpm

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 开发模式

```bash
npm run dev
```

启动开发服务器后，访问 http://localhost:3000 查看应用。

### 生产构建

```bash
npm run build
npm start
```

## 项目结构

```
vercel-proxy/
├── app/
│   ├── page.tsx      # 主页面组件
│   └── route.ts      # API 路由处理
├── public/           # 静态资源
├── next.config.js    # Next.js 配置
├── vercel.json       # Vercel 部署配置
├── tsconfig.json     # TypeScript 配置
└── package.json
```

## 部署

### Vercel 部署（推荐）

项目已配置 `vercel.json`，可直接推送到 Vercel 进行部署：

1. 将项目推送到 Git 仓库
2. 在 Vercel 中导入项目
3. Vercel 会自动识别 Next.js 项目并完成部署

### 其他平台

项目也可部署到其他支持 Node.js 的平台，如 Netlify、Docker 等。

## 配置说明

### next.config.js

项目配置文件，包含 Next.js 的各项设置。

### vercel.json

Vercel 平台特定配置，确保在 Vercel 平台上的最佳兼容性和性能。

## 技术栈

- **框架**: Next.js 14+ (App Router)
- **语言**: TypeScript
- **运行环境**: Node.js

## 许可证

本项目遵循开源许可证。
```