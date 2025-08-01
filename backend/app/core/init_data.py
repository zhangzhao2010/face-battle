import json
import os
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.candidate import Candidate
from app.core.config import settings

async def init_candidates():
    """初始化候选人数据"""
    db = SessionLocal()
    try:
        # 检查是否已有候选人数据
        existing_count = db.query(Candidate).count()
        if existing_count > 0:
            print(f"候选人数据已存在，共 {existing_count} 位候选人")
            return
        
        # 读取候选人数据文件
        candidates_file = "../candidates_data/candidates.json"
        if not os.path.exists(candidates_file):
            print(f"候选人数据文件不存在: {candidates_file}")
            return
        
        with open(candidates_file, 'r', encoding='utf-8') as f:
            candidates_data = json.load(f)
        
        # 创建候选人记录
        for data in candidates_data:
            candidate = Candidate(
                name=data["姓名"],
                age=data["年龄"],
                description=data["一句话简介"],
                photo=data["照片"].replace("./", "/static/"),  # 转换为静态文件路径
                score=settings.INITIAL_SCORE
            )
            db.add(candidate)
        
        db.commit()
        print(f"成功初始化 {len(candidates_data)} 位候选人数据")
        
    except Exception as e:
        print(f"初始化候选人数据失败: {e}")
        db.rollback()
    finally:
        db.close()

def create_sample_data():
    """创建示例数据（如果没有候选人数据文件）"""
    db = SessionLocal()
    try:
        # 检查是否已有候选人数据
        existing_count = db.query(Candidate).count()
        if existing_count > 0:
            return
        
        # 创建示例候选人
        sample_candidates = [
            {
                "name": "张小美",
                "age": 22,
                "description": "清纯系美女",
                "photo": "/static/images/sample1.jpg"
            },
            {
                "name": "李佳人",
                "age": 24,
                "description": "气质型美女",
                "photo": "/static/images/sample2.jpg"
            },
            {
                "name": "王美丽",
                "age": 23,
                "description": "甜美可爱型",
                "photo": "/static/images/sample3.jpg"
            },
            {
                "name": "赵雅琪",
                "age": 25,
                "description": "知性优雅型",
                "photo": "/static/images/sample4.jpg"
            },
            {
                "name": "陈思思",
                "age": 21,
                "description": "青春活力型",
                "photo": "/static/images/sample5.jpg"
            }
        ]
        
        for data in sample_candidates:
            candidate = Candidate(
                name=data["name"],
                age=data["age"],
                description=data["description"],
                photo=data["photo"],
                score=settings.INITIAL_SCORE
            )
            db.add(candidate)
        
        db.commit()
        print(f"成功创建 {len(sample_candidates)} 位示例候选人")
        
    except Exception as e:
        print(f"创建示例数据失败: {e}")
        db.rollback()
    finally:
        db.close()
