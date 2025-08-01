# 颜值对战平台 (Face Battle) - 技术选型文档

## 1. 项目架构

### 1.1 整体架构
- **架构模式**: 前后端分离架构
- **开发模式**: 前端和后端独立开发、独立部署
- **通信方式**: RESTful API + JSON数据交换
- **跨域处理**: CORS配置支持前后端分离

### 1.2 架构优势
- 前后端团队可并行开发，提高开发效率
- 前端可独立部署到CDN，提升用户体验
- 后端API可复用，支持多端访问（Web、移动端）
- 技术栈选择更灵活，便于维护和扩展

## 2. 前端技术选型

### 2.1 核心框架
**Next.js (最新版本)**
- **选择理由**:
  - React生态成熟，组件化开发效率高
  - 内置SSR/SSG支持，SEO友好
  - 自动代码分割，性能优化出色
  - 丰富的插件生态和社区支持
  - TypeScript原生支持

### 2.2 技术栈详情
- **UI框架**: React (最新版本)
- **路由**: Next.js App Router
- **状态管理**: React Context + useState/useReducer
- **样式方案**: Tailwind CSS + CSS Modules
- **HTTP客户端**: Axios
- **类型检查**: TypeScript
- **构建工具**: Next.js内置Webpack
- **包管理**: npm/yarn

### 2.3 UI组件库
- **Ant Design** 或 **Material-UI**: 快速构建美观界面
- **Framer Motion**: 动画效果增强用户体验
- **React Hot Toast**: 消息提示组件

## 3. 后端技术选型

### 3.1 核心框架
**FastAPI (最新版本)**
- **选择理由**:
  - 高性能异步框架，基于Starlette和Pydantic
  - 自动生成OpenAPI文档，API调试便捷
  - 原生支持类型提示，代码质量高
  - 内置数据验证和序列化
  - 现代Python特性支持（async/await）

### 3.2 技术栈详情
- **Web框架**: FastAPI
- **ASGI服务器**: Uvicorn
- **ORM框架**: SQLAlchemy + Alembic
- **数据验证**: Pydantic
- **HTTP客户端**: httpx
- **API文档**: 自动生成Swagger UI

### 3.3 Python版本
- **Python 3.11**: 稳定版本，性能优化和新特性支持

## 4. 数据库技术选型

### 4.1 主数据库
**MySQL (最新版本)**
- **选择理由**:
  - 成熟稳定，生产环境广泛使用
  - 支持ACID事务，数据一致性保障
  - 丰富的索引类型，查询性能优秀
  - 社区活跃，文档完善
  - 云服务支持完善（AWS RDS、阿里云等）

### 4.2 数据库设计
- **字符集**: utf8mb4 (支持emoji和特殊字符)
- **存储引擎**: InnoDB (支持事务和外键)
- **连接池**: SQLAlchemy连接池管理
- **迁移工具**: Alembic数据库版本控制

## 5. 开发工具与环境

### 5.1 开发环境
- **前端开发**: Node.js (最新LTS版本) + npm/yarn
- **后端开发**: Python 3.11 + pip/poetry
- **数据库**: MySQL (最新版本) + MySQL Workbench
- **API测试**: Postman/Insomnia
- **版本控制**: Git

### 5.2 代码质量
- **前端**: ESLint + Prettier + Husky
- **后端**: Black + isort + flake8 + mypy
- **测试框架**: 
  - 前端: Jest + React Testing Library
  - 后端: pytest + pytest-asyncio

### 5.3 开发工具
- **IDE**: VS Code + 相关插件
- **数据库管理**: DBeaver/MySQL Workbench
- **API文档**: FastAPI自动生成 + Postman

## 6. 部署方案

### 6.1 部署环境
- **服务器**: AWS EC2 单台实例
- **操作系统**: Ubuntu/Amazon Linux
- **Web服务器**: Nginx (反向代理 + 静态文件服务)

### 6.2 部署架构
```
EC2 实例
├── Nginx (端口80/443)
│   ├── 前端静态文件服务
│   └── 后端API反向代理
├── Next.js 前端应用 (端口3000)
├── FastAPI 后端应用 (端口8000)
└── MySQL 数据库 (端口3306)
```

### 6.3 部署流程
1. **前端部署**:
   - Next.js build生成静态文件
   - 部署到Nginx静态目录
   
2. **后端部署**:
   - Python虚拟环境安装依赖
   - Uvicorn启动FastAPI应用
   - Nginx反向代理到后端端口

3. **数据库部署**:
   - MySQL安装和配置
   - 数据库初始化和迁移
   - 候选人数据导入

### 6.4 进程管理
- **Systemd**: 管理后端服务自启动
- **PM2**: Node.js进程管理 (可选)
- **日志管理**: 系统日志 + 应用日志

---

**文档版本**: v2.0  
**创建日期**: 2025-08-01  
**最后更新**: 2025-08-01
