# 颜值PK - 前端项目

基于Next.js 13.x + TypeScript + Tailwind CSS的现代化Web应用前端。

## 🔄 最新更新 (根据API文档完全重构)

### 重大修正内容

1. **API接口完全重构**
   - 根据当前目录下的 `API.md` 文档完全重写了所有API调用
   - 更新了所有TypeScript类型定义以匹配新的API结构
   - 修正了所有组件以使用新的API响应格式

2. **核心功能调整**
   - 比较功能改为投票功能 (`/api/battle` → `/api/vote`)
   - 移除了跳过功能，改为换一对候选人功能
   - 排行榜API从 `/api/candidates` 改为 `/api/ranking`
   - 候选人详情API从 `/api/candidates/{id}` 改为 `/api/candidate/{id}`

3. **数据结构调整**
   - 候选人照片从多张照片数组改为单张照片字符串
   - 移除了候选人的身高、体重等字段
   - 胜率计算方式调整（从小数改为百分比）
   - 移除了比较历史功能（API不支持）

4. **组件重构**
   - `ComparisonView` 重写为投票界面
   - `CandidateCard` 适配新的数据结构
   - `RankingView` 和 `RankingTable` 适配新的排行榜API
   - `CandidateProfile` 简化为基础信息展示

### API端点对应关系

| 功能 | 新API端点 | 前端组件 | 状态 |
|------|---------|----------|------|
| 获取对战候选人对 | `GET /api/battle` | `ComparisonView` | ✅ 已重构 |
| 提交投票 | `POST /api/vote` | `ComparisonView` | ✅ 已重构 |
| 获取排行榜 | `GET /api/ranking` | `RankingView` | ✅ 已重构 |
| 获取候选人详情 | `GET /api/candidate/{id}` | `CandidateProfile` | ✅ 已重构 |

### 移除的功能

- ❌ 跳过比较功能（API不支持）
- ❌ 比较历史功能（API不支持）
- ❌ 系统统计功能（API不支持）
- ❌ 多张照片浏览（API只支持单张照片）
- ❌ 排序功能（API不支持）

## 🚀 快速开始

### 环境要求

- Node.js 16.x 或更高版本
- npm 或 yarn 包管理器

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 环境配置

确保 `.env.local` 文件中的API端点配置正确：

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_IMAGES_BASE_URL=http://localhost:8000
```

### 开发环境运行

```bash
npm run dev
# 或
yarn dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建测试

运行构建测试脚本验证项目配置：

```bash
node scripts/test-build.js
```

### 构建生产版本

```bash
npm run build
npm run start
# 或
yarn build
yarn start
```

## 📁 项目结构

```
src/
├── app/                    # Next.js 13 App Router页面
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页（投票页面）
│   ├── ranking/           # 排行榜页面
│   ├── candidates/[id]/   # 候选人详情页面
│   ├── about/             # 关于我们页面
│   ├── not-found.tsx      # 404页面
│   ├── error.tsx          # 错误页面
│   └── loading.tsx        # 加载页面
├── components/            # React组件
│   ├── common/           # 通用组件
│   │   ├── Navbar.tsx    # 导航栏
│   │   ├── Loading.tsx   # 加载组件
│   │   ├── ErrorMessage.tsx # 错误提示
│   │   └── Pagination.tsx # 分页组件
│   ├── comparison/       # 投票页面组件
│   │   ├── ComparisonView.tsx # 投票主视图
│   │   └── CandidateCard.tsx  # 候选人卡片
│   ├── ranking/          # 排行榜组件
│   │   ├── RankingView.tsx    # 排行榜主视图
│   │   └── RankingTable.tsx   # 排行榜表格
│   └── profile/          # 候选人详情组件
│       └── CandidateProfile.tsx # 候选人详情页
├── lib/                  # 工具库
│   ├── api.ts           # API客户端
│   └── utils.ts         # 工具函数
├── types/               # TypeScript类型定义
│   ├── candidate.ts     # 候选人类型
│   ├── comparison.ts    # 投票类型
│   └── api.ts          # API类型
└── styles/             # 样式文件
    └── globals.css     # 全局样式
```

## 🎨 技术栈

- **框架**: Next.js 13.x (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **状态管理**: React Context API
- **HTTP客户端**: Axios
- **图标**: Lucide React
- **构建工具**: Next.js内置

## 🔧 主要功能

### 1. 颜值投票页面
- 随机展示两位候选人进行投票
- 支持鼠标点击和键盘快捷键操作
- 实时显示投票结果和积分变化
- 流畅的页面切换和加载动画

### 2. 排行榜页面
- 基于ELO评分的实时排行榜
- 显示候选人积分、胜率、总票数等信息
- 分页浏览功能
- 实时统计信息展示

### 3. 候选人详情页
- 详细的个人信息展示
- 积分、排名、胜率等统计数据
- 战绩可视化展示

### 4. 响应式设计
- 移动端和桌面端自适应
- 触摸友好的交互设计
- 优化的图片加载和显示

## 🎯 核心特性

### 性能优化
- Next.js 13 App Router的服务端渲染
- 图片懒加载和优化
- 代码分割和动态导入
- 缓存策略优化

### 用户体验
- 流畅的动画效果
- 键盘快捷键支持
- 加载状态和错误处理
- 无障碍访问支持

### 开发体验
- TypeScript严格类型检查
- ESLint代码规范检查
- 组件化开发模式
- 热重载开发环境

## 🔌 API集成

前端通过Axios与后端API进行通信，主要API端点包括：

- `GET /api/battle` - 获取对战候选人对
- `POST /api/vote` - 提交投票结果
- `GET /api/ranking` - 获取排行榜数据
- `GET /api/candidate/{id}` - 获取候选人详情

## 🎨 样式系统

使用Tailwind CSS构建的设计系统：

- **主色调**: 粉色系（primary）和蓝色系（secondary）
- **组件样式**: 统一的按钮、卡片、表格样式
- **动画效果**: 淡入、滑动、缩放等过渡动画
- **响应式**: 移动优先的响应式设计

## 🔧 开发指南

### 添加新页面
1. 在`src/app/`目录下创建新的路由文件夹
2. 添加`page.tsx`文件定义页面组件
3. 可选添加`layout.tsx`、`loading.tsx`等特殊文件

### 创建新组件
1. 在`src/components/`相应分类目录下创建组件文件
2. 使用TypeScript定义组件Props接口
3. 遵循组件命名和文件结构规范

### API调用
1. 在`src/lib/api.ts`中定义新的API方法
2. 在`src/types/`中定义相关的TypeScript类型
3. 在组件中使用API方法获取数据

## 📱 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)
- 移动端浏览器

## 🚀 部署

### 构建优化
```bash
npm run build
```

### 静态导出（可选）
```bash
npm run build && npm run export
```

### 部署到Vercel
```bash
vercel --prod
```

## 🤝 贡献指南

1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

本项目采用MIT许可证 - 查看[LICENSE](../LICENSE)文件了解详情。

## 🔗 相关链接

- [Next.js文档](https://nextjs.org/docs)
- [TypeScript文档](https://www.typescriptlang.org/docs)
- [Tailwind CSS文档](https://tailwindcss.com/docs)
- [项目API文档](./API.md)
