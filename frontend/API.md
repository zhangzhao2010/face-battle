# Face Battle API 文档

## 基础信息
- **Base URL**: `/api`
- **数据格式**: JSON
- **编码**: UTF-8

## API 接口

### 1. 获取对战候选人
获取两位随机候选人进行对比投票

**请求**
```
GET /api/battle
```

**响应**
```json
{
  "success": true,
  "data": {
    "candidate1": {
      "id": 1,
      "name": "张小美",
      "age": 22,
      "description": "清纯系美女",
      "photo": "/images/1.jpg",
      "score": 1250
    },
    "candidate2": {
      "id": 5,
      "name": "李佳人",
      "age": 24,
      "description": "气质型美女",
      "photo": "/images/5.jpg",
      "score": 1180
    }
  }
}
```

### 2. 提交投票
用户选择获胜者后提交投票

**请求**
```
POST /api/vote
Content-Type: application/json

{
  "winner_id": 1,
  "loser_id": 5,
  "user_ip": "192.168.1.100"
}
```

**响应**
```json
{
  "success": true,
  "data": {
    "winner_score_change": +15,
    "loser_score_change": -15,
    "winner_new_score": 1265,
    "loser_new_score": 1165
  }
}
```

### 3. 获取排行榜
获取所有候选人的排名列表

**请求**
```
GET /api/ranking?page=1&limit=20
```

**参数**
- `page`: 页码，默认1
- `limit`: 每页数量，默认20，最大100

**响应**
```json
{
  "success": true,
  "data": {
    "total": 50,
    "page": 1,
    "limit": 20,
    "candidates": [
      {
        "rank": 1,
        "id": 3,
        "name": "王美丽",
        "photo": "/images/3.jpg",
        "score": 1450,
        "total_votes": 156,
        "win_rate": 68.5
      },
      {
        "rank": 2,
        "id": 1,
        "name": "张小美",
        "photo": "/images/1.jpg",
        "score": 1265,
        "total_votes": 89,
        "win_rate": 62.9
      }
    ]
  }
}
```

### 4. 获取候选人详情
获取单个候选人的详细信息

**请求**
```
GET /api/candidate/{id}
```

**响应**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "张小美",
    "age": 22,
    "description": "清纯系美女",
    "photo": "/images/1.jpg",
    "score": 1265,
    "total_votes": 89,
    "wins": 56,
    "losses": 33,
    "win_rate": 62.9,
    "rank": 2
  }
}
```

## 错误响应格式

```json
{
  "success": false,
  "error": {
    "code": "INVALID_CANDIDATE",
    "message": "候选人不存在"
  }
}
```

## 常见错误码

| 错误码 | 说明 |
|--------|------|
| `INVALID_CANDIDATE` | 候选人ID无效 |
| `INVALID_VOTE` | 投票参数无效 |
| `RATE_LIMITED` | 请求频率过高 |
| `SERVER_ERROR` | 服务器内部错误 |

## 业务规则

1. **积分计算**: 使用ELO算法，积分变化范围10-50分
2. **投票限制**: 同一IP每分钟最多投票10次
3. **候选人匹配**: 随机选择，避免重复过多
4. **积分下限**: 候选人积分最低为0分

## 数据更新频率

- 积分和排名：实时更新
- 统计数据：实时计算
- 排行榜缓存：30秒更新一次
