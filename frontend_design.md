# 颜值对战平台 - 前端详细设计规划

## 1. 技术栈确认（基于技术选型文档）

### 1.1 核心技术
- **框架**: Next.js (最新版本) + React
- **语言**: TypeScript
- **样式**: Tailwind CSS + CSS Modules
- **HTTP客户端**: Axios
- **状态管理**: React Context + useState/useReducer
- **UI组件**: 自定义组件 + 可选Ant Design
- **动画**: Framer Motion
- **消息提示**: React Hot Toast

### 1.2 项目结构
```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 主页（投票页面）
│   │   ├── ranking/
│   │   │   └── page.tsx       # 排行榜页面
│   │   └── globals.css        # 全局样式
│   ├── components/            # 可复用组件
│   │   ├── ui/               # 基础UI组件
│   │   ├── BattleCard.tsx    # 对战卡片组件
│   │   ├── RankingList.tsx   # 排行榜列表组件
│   │   └── Navigation.tsx    # 导航组件
│   ├── lib/                  # 工具库
│   │   ├── api.ts           # API调用封装
│   │   ├── types.ts         # TypeScript类型定义
│   │   └── utils.ts         # 工具函数
│   ├── hooks/               # 自定义Hooks
│   │   ├── useBattle.ts     # 对战逻辑Hook
│   │   └── useRanking.ts    # 排行榜Hook
│   └── context/             # React Context
│       └── AppContext.tsx   # 全局状态管理
├── public/                  # 静态资源
├── tailwind.config.js      # Tailwind配置
├── next.config.js          # Next.js配置
├── tsconfig.json           # TypeScript配置
└── package.json            # 依赖管理
```

## 2. 页面设计规划

### 2.1 主页面（投票页面）- `/`

#### 2.1.1 布局结构
```
┌─────────────────────────────────────┐
│           网站标题/Logo              │
├─────────────────────────────────────┤
│  ┌─────────────┐ VS ┌─────────────┐  │
│  │             │    │             │  │
│  │  候选人1    │    │  候选人2    │  │
│  │   照片      │    │   照片      │  │
│  │             │    │             │  │
│  └─────────────┘    └─────────────┘  │
│  ┌─────────────┐    ┌─────────────┐  │
│  │   姓名      │    │   姓名      │  │
│  │   年龄      │    │   年龄      │  │
│  │   积分      │    │   积分      │  │
│  │   简介      │    │   简介      │  │
│  └─────────────┘    └─────────────┘  │
│  ┌─────────────┐    ┌─────────────┐  │
│  │  [投票按钮] │    │  [投票按钮] │  │
│  └─────────────┘    └─────────────┘  │
├─────────────────────────────────────┤
│        [查看排行榜] [统计信息]        │
└─────────────────────────────────────┘
```

#### 2.1.2 响应式设计
- **桌面端**: 左右并排布局，照片尺寸 300x400px
- **移动端**: 上下堆叠布局，照片尺寸 250x333px
- **平板端**: 适中尺寸，保持左右布局

#### 2.1.3 交互设计
- **投票动画**: 点击后卡片放大，显示积分变化动画
- **加载状态**: 获取下一对候选人时显示加载动画
- **投票反馈**: Toast消息显示投票结果和积分变化
- **连续投票**: 投票后自动加载下一对，无需刷新

### 2.2 排行榜页面 - `/ranking`

#### 2.2.1 布局结构
```
┌─────────────────────────────────────┐
│           排行榜标题                 │
├─────────────────────────────────────┤
│ 排名 │ 头像 │ 姓名 │ 积分 │ 胜率 │投票数│
├─────────────────────────────────────┤
│  1   │ 📷  │ XXX │ 1050│ 65% │ 100 │
│  2   │ 📷  │ XXX │ 1030│ 62% │  95 │
│  3   │ 📷  │ XXX │ 1020│ 60% │  90 │
│ ...  │ ... │ ... │ ... │ ... │ ... │
├─────────────────────────────────────┤
│          [返回投票] [加载更多]        │
└─────────────────────────────────────┘
```

#### 2.2.2 功能特性
- **分页加载**: 每页20条记录，支持无限滚动
- **实时更新**: 定期刷新排名数据
- **详细信息**: 点击候选人查看详细统计
- **排名变化**: 显示排名上升/下降趋势

## 3. 组件设计

### 3.1 BattleCard 组件
```typescript
interface BattleCardProps {
  candidate: Candidate;
  onVote: (candidateId: number) => void;
  isVoting: boolean;
  showResult?: boolean;
  scoreChange?: number;
}
```

**功能**:
- 显示候选人信息和照片
- 处理投票点击事件
- 显示投票动画和结果反馈
- 响应式布局适配

### 3.2 RankingList 组件
```typescript
interface RankingListProps {
  candidates: RankingItem[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}
```

**功能**:
- 展示排行榜列表
- 支持分页和无限滚动
- 显示加载状态
- 排名变化动画

### 3.3 Navigation 组件
```typescript
interface NavigationProps {
  currentPage: 'battle' | 'ranking';
}
```

**功能**:
- 页面导航切换
- 当前页面状态指示
- 响应式导航菜单

## 4. 状态管理设计

### 4.1 全局状态结构
```typescript
interface AppState {
  currentBattle: BattlePair | null;
  isVoting: boolean;
  voteResult: VoteResult | null;
  ranking: RankingItem[];
  rankingPage: number;
  rankingLoading: boolean;
  error: string | null;
}
```

### 4.2 Context Actions
```typescript
type AppAction = 
  | { type: 'SET_BATTLE'; payload: BattlePair }
  | { type: 'SET_VOTING'; payload: boolean }
  | { type: 'SET_VOTE_RESULT'; payload: VoteResult }
  | { type: 'SET_RANKING'; payload: RankingItem[] }
  | { type: 'SET_ERROR'; payload: string };
```

## 5. API集成设计

### 5.1 API Service 封装
```typescript
class ApiService {
  private baseURL = 'http://localhost:8000/api';
  
  async getBattlePair(): Promise<BattlePair>;
  async submitVote(vote: VoteRequest): Promise<VoteResponse>;
  async getRanking(page: number, limit: number): Promise<RankingResponse>;
  async getCandidateDetail(id: number): Promise<CandidateDetail>;
}
```

### 5.2 错误处理
- 网络错误重试机制
- 用户友好的错误提示
- 降级处理（离线模式）

## 6. 性能优化

### 6.1 图片优化
- Next.js Image组件自动优化
- 懒加载和预加载策略
- WebP格式支持
- 响应式图片尺寸

### 6.2 代码优化
- 组件懒加载
- API请求缓存
- 防抖处理用户操作
- 虚拟滚动（排行榜）

## 7. 用户体验设计

### 7.1 加载状态
- 骨架屏加载效果
- 进度指示器
- 平滑的状态转换

### 7.2 动画效果
- 投票按钮点击动画
- 积分变化数字动画
- 页面切换过渡动画
- 排名变化指示动画

### 7.3 反馈机制
- 投票成功Toast提示
- 积分变化实时显示
- 网络状态指示
- 错误恢复提示

## 8. TypeScript 类型定义

### 8.1 API 响应类型
```typescript
// 基础API响应格式
interface APIResponse<T> {
  success: boolean;
  data: T | null;
  error: object | null;
}

// 候选人基础信息
interface CandidateResponse {
  id: number;
  name: string;
  age: number;
  description: string | null;
  photo: string;
  score: number;
}

// 对战候选人对
interface BattlePair {
  candidate1: CandidateResponse;
  candidate2: CandidateResponse;
}

// 投票请求
interface VoteRequest {
  winner_id: number;
  loser_id: number;
  user_ip: string;
}

// 投票响应
interface VoteResponse {
  winner_score_change: number;
  loser_score_change: number;
  winner_new_score: number;
  loser_new_score: number;
}

// 排行榜项目
interface RankingItem {
  rank: number;
  id: number;
  name: string;
  photo: string;
  score: number;
  total_votes: number;
  win_rate: number;
}

// 排行榜响应
interface RankingResponse {
  total: number;
  page: number;
  limit: number;
  candidates: RankingItem[];
}

// 候选人详细信息
interface CandidateDetail {
  id: number;
  name: string;
  age: number;
  description: string | null;
  photo: string;
  score: number;
  total_votes: number;
  wins: number;
  losses: number;
  win_rate: number;
  rank: number | null;
}
```

### 8.2 组件Props类型
```typescript
// 对战卡片组件Props
interface BattleCardProps {
  candidate: CandidateResponse;
  onVote: (candidateId: number) => void;
  isVoting: boolean;
  showResult?: boolean;
  scoreChange?: number;
  disabled?: boolean;
}

// 排行榜列表组件Props
interface RankingListProps {
  candidates: RankingItem[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onCandidateClick?: (candidate: RankingItem) => void;
}

// 导航组件Props
interface NavigationProps {
  currentPage: 'battle' | 'ranking';
  className?: string;
}
```

## 9. 开发注意事项

### 9.1 代码规范
- 使用ESLint + Prettier进行代码格式化
- 遵循React和TypeScript最佳实践
- 组件命名使用PascalCase
- 文件命名使用camelCase

### 9.2 性能考虑
- 避免不必要的重渲染
- 合理使用useMemo和useCallback
- 图片懒加载和预加载
- API请求去重和缓存

### 9.3 用户体验
- 加载状态的友好提示
- 错误处理的用户友好
- 响应式设计的一致性
- 无障碍访问支持

---

**文档版本**: v1.0  
**创建日期**: 2025-08-01  
**最后更新**: 2025-08-01
