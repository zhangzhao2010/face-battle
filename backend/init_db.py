#!/usr/bin/env python3
"""
数据库初始化脚本
"""
import asyncio
from app.database import engine, Base
from app.core.init_data import init_candidates, create_sample_data

def create_tables():
    """创建数据库表"""
    print("正在创建数据库表...")
    Base.metadata.create_all(bind=engine)
    print("数据库表创建完成")

async def main():
    """主函数"""
    # 创建表
    create_tables()
    
    # 初始化候选人数据
    print("正在初始化候选人数据...")
    await init_candidates()
    
    # 如果没有候选人数据文件，创建示例数据
    from app.database import SessionLocal
    from app.models.candidate import Candidate
    db = SessionLocal()
    try:
        count = db.query(Candidate).count()
        if count == 0:
            print("未找到候选人数据，创建示例数据...")
            create_sample_data()
    finally:
        db.close()
    
    print("数据库初始化完成！")

if __name__ == "__main__":
    asyncio.run(main())
