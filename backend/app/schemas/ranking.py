from pydantic import BaseModel
from typing import List

class RankingItem(BaseModel):
    """排行榜项目"""
    rank: int
    id: int
    name: str
    photo: str
    score: int
    total_votes: int
    win_rate: float
    
    class Config:
        from_attributes = True

class RankingResponse(BaseModel):
    """排行榜响应"""
    total: int
    page: int
    limit: int
    candidates: List[RankingItem]
