# 全栈待办事项应用 (Full Stack Todo App)

这是一个基于 React, Express 和 Supabase 的全栈待办事项应用。

## 功能特性

- **用户认证**：注册、登录、退出 (Supabase Auth)。
- **待办事项管理**：创建、查看、更新 (完成/未完成)、删除。
- **数据安全**：使用 Supabase RLS (行级安全) 保护用户数据。
- **全栈架构**：
  - 前端：React + TypeScript + Vite + Tailwind CSS + Zustand
  - 后端：Express + TypeScript
  - 数据库：Supabase (PostgreSQL)

## 目录结构

- `src/` - 前端源代码
  - `pages/` - 页面组件 (Login, Home)
  - `store/` - 状态管理 (Auth, Todos)
  - `lib/` - 工具库 (Supabase Client)
- `api/` - 后端源代码
  - `routes/` - API 路由 (Todos)
  - `middlewares/` - 中间件 (Auth)
  - `utils/` - 工具函数
- `supabase/` - 数据库迁移文件

## 快速开始

1. **安装依赖**
   ```bash
   npm install
   ```

2. **环境变量配置**
   项目根目录下的 `.env` 文件已配置好 Supabase 的相关 Key。

3. **启动开发服务器**
   ```bash
   npm run dev
   ```
   此命令会同时启动前端 (http://localhost:5173) 和后端 (http://localhost:3001)。

4. **使用应用**
   - 打开浏览器访问 http://localhost:5173
   - 点击 "注册" 创建新账户
   - 登录后即可管理您的待办事项

## 数据库

数据库表结构已通过迁移文件 `supabase/migrations` 自动创建。
主要包含 `todos` 表，并启用了 RLS 策略，确保用户只能访问自己的数据。
