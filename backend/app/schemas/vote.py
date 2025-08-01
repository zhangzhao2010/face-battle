from pydantic import BaseModel

class VoteRequest(BaseModel):
    """投票请求"""
    winner_id: int
    loser_id: int
    user_ip: str

class VoteResponse(BaseModel):
    """投票响应"""
    winner_score_change: int
    loser_score_change: int
    winner_new_score: int
    loser_new_score: int
