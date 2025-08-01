import os
from typing import List
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # 应用配置
    APP_NAME: str = "Face Battle API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True

    # 服务器配置
    HOST: str = "0.0.0.0"
    PORT: int = 8000

    # 数据库配置
    DATABASE_URL: str = "mysql+pymysql://root:password@localhost:3306/face_battle"

    # CORS配置
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000", "http://127.0.0.1:3000"]

    # ELO积分系统配置
    INITIAL_SCORE: int = 1000
    K_FACTOR: int = 32  # ELO算法K因子
    MIN_SCORE: int = 0
    MAX_SCORE_CHANGE: int = 50
    MIN_SCORE_CHANGE: int = 10

    # 投票限制配置
    VOTE_RATE_LIMIT: int = 100  # 每分钟最多投票次数

    class Config:
        env_file = ".env"


settings = Settings()
