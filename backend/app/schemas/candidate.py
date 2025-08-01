from pydantic import BaseModel
from typing import Optional

class CandidateBase(BaseModel):
    """候选人基础信息"""
    id: int
    name: str
    age: int
    description: Optional[str] = None
    photo: str
    score: int
    
    class Config:
        from_attributes = True

class CandidateResponse(CandidateBase):
    """候选人响应信息（用于对战）"""
    pass

class CandidateDetail(CandidateBase):
    """候选人详细信息"""
    total_votes: int
    wins: int
    losses: int
    win_rate: float
    rank: Optional[int] = None

class BattlePair(BaseModel):
    """对战候选人对"""
    candidate1: CandidateResponse
    candidate2: CandidateResponse
