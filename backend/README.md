# Face Battle Backend

颜值对战平台后端API服务

## 技术栈

- **框架**: FastAPI
- **数据库**: MySQL + SQLAlchemy
- **Python版本**: 3.11+

## 项目结构

```
backend/
├── app/
│   ├── api/                # API路由
│   │   └── routes.py
│   ├── core/               # 核心配置
│   │   ├── config.py
│   │   └── init_data.py
│   ├── models/             # 数据模型
│   │   ├── candidate.py
│   │   └── vote.py
│   ├── schemas/            # Pydantic模式
│   │   ├── candidate.py
│   │   ├── vote.py
│   │   ├── ranking.py
│   │   └── common.py
│   ├── services/           # 业务逻辑
│   │   ├── candidate_service.py
│   │   ├── vote_service.py
│   │   └── elo_calculator.py
│   └── database.py         # 数据库配置
├── alembic/                # 数据库迁移
├── static/                 # 静态文件
│   └── images/            # 候选人照片
├── main.py                 # 应用入口
├── run.py                  # 启动脚本
├── init_db.py             # 数据库初始化
├── requirements.txt        # 依赖包
└── .env                   # 环境配置
```

## 安装和运行

### 1. 安装依赖

```bash
pip install -r requirements.txt
```

### 2. 配置环境

复制 `.env` 文件并修改数据库配置：

```bash
# 数据库配置
DATABASE_URL=mysql+pymysql://username:password@localhost:3306/face_battle
```

### 3. 创建数据库

```sql
CREATE DATABASE face_battle CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. 初始化数据库

```bash
python init_db.py
```

### 5. 启动服务

```bash
# 开发模式
python run.py

# 或者直接运行
python main.py

# 生产模式
uvicorn main:app --host 0.0.0.0 --port 8000
```

## API文档

启动服务后访问：
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 主要API接口

### 1. 获取对战候选人
```
GET /api/battle
```

### 2. 提交投票
```
POST /api/vote
{
  "winner_id": 1,
  "loser_id": 2,
  "user_ip": "192.168.1.100"
}
```

### 3. 获取排行榜
```
GET /api/ranking?page=1&limit=20
```

### 4. 获取候选人详情
```
GET /api/candidate/{id}
```

## 核心功能

### ELO积分系统
- 使用ELO算法计算积分变化
- 积分变化范围：10-50分
- 最低积分：0分

### 投票限制
- 同一IP每分钟最多投票10次
- 防止刷票行为

### 数据统计
- 实时计算胜率
- 自动更新排名
- 记录投票历史

## 数据库表结构

### candidates (候选人表)
- id: 主键
- name: 姓名
- age: 年龄
- description: 简介
- photo: 照片路径
- score: 当前积分
- total_votes: 总投票数
- wins: 胜利次数
- losses: 失败次数

### votes (投票表)
- id: 主键
- winner_id: 获胜者ID
- loser_id: 失败者ID
- user_ip: 用户IP
- winner_score_change: 获胜者积分变化
- loser_score_change: 失败者积分变化
- created_at: 投票时间

## 开发说明

### 添加新候选人
1. 将照片放入 `static/images/` 目录
2. 修改 `candidates_data/candidates.json` 文件
3. 重新运行 `init_db.py`

### 修改积分规则
在 `app/core/config.py` 中修改相关配置：
- `INITIAL_SCORE`: 初始积分
- `K_FACTOR`: ELO算法K因子
- `MAX_SCORE_CHANGE`: 最大积分变化

### 数据库迁移
```bash
# 生成迁移文件
alembic revision --autogenerate -m "description"

# 执行迁移
alembic upgrade head
```

## 部署建议

### 生产环境配置
1. 设置 `DEBUG=False`
2. 使用专用数据库用户
3. 配置反向代理（Nginx）
4. 使用进程管理器（systemd/supervisor）

### 性能优化
1. 数据库连接池配置
2. 静态文件CDN
3. 缓存热点数据
4. 数据库索引优化
