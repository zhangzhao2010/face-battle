from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.common import APIResponse
from app.schemas.candidate import BattlePair, CandidateDetail
from app.schemas.vote import VoteRequest, VoteResponse
from app.schemas.ranking import RankingResponse
from app.services.candidate_service import CandidateService
from app.services.vote_service import VoteService

# 创建API路由器
api_router = APIRouter()

@api_router.get("/battle", response_model=APIResponse[BattlePair])
async def get_battle_pair(db: Session = Depends(get_db)):
    """获取对战候选人对"""
    try:
        battle_pair = CandidateService.get_battle_pair(db)
        if not battle_pair:
            return APIResponse.error_response(
                "NO_CANDIDATES", "候选人数量不足"
            )
        
        return APIResponse.success_response(battle_pair)
    
    except Exception as e:
        return APIResponse.error_response(
            "SERVER_ERROR", f"服务器内部错误: {str(e)}"
        )

@api_router.post("/vote", response_model=APIResponse[VoteResponse])
async def submit_vote(
    vote_request: VoteRequest,
    request: Request,
    db: Session = Depends(get_db)
):
    """提交投票"""
    try:
        # 获取客户端IP
        client_ip = request.client.host
        vote_request.user_ip = client_ip
        
        # 验证候选人ID
        if vote_request.winner_id == vote_request.loser_id:
            return APIResponse.error_response(
                "INVALID_VOTE", "获胜者和失败者不能是同一人"
            )
        
        # 处理投票
        vote_response = VoteService.process_vote(db, vote_request)
        
        if not vote_response:
            return APIResponse.error_response(
                "VOTE_FAILED", "投票失败，可能是频率限制或候选人无效"
            )
        
        return APIResponse.success_response(vote_response)
    
    except Exception as e:
        return APIResponse.error_response(
            "SERVER_ERROR", f"服务器内部错误: {str(e)}"
        )

@api_router.get("/ranking", response_model=APIResponse[RankingResponse])
async def get_ranking(
    page: int = 1,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    """获取排行榜"""
    try:
        # 验证参数
        if page < 1:
            page = 1
        if limit < 1 or limit > 100:
            limit = 20
        
        ranking = CandidateService.get_ranking(db, page, limit)
        return APIResponse.success_response(ranking)
    
    except Exception as e:
        return APIResponse.error_response(
            "SERVER_ERROR", f"服务器内部错误: {str(e)}"
        )

@api_router.get("/candidate/{candidate_id}", response_model=APIResponse[CandidateDetail])
async def get_candidate_detail(
    candidate_id: int,
    db: Session = Depends(get_db)
):
    """获取候选人详情"""
    try:
        candidate_detail = CandidateService.get_candidate_detail(db, candidate_id)
        
        if not candidate_detail:
            return APIResponse.error_response(
                "INVALID_CANDIDATE", "候选人不存在"
            )
        
        return APIResponse.success_response(candidate_detail)
    
    except Exception as e:
        return APIResponse.error_response(
            "SERVER_ERROR", f"服务器内部错误: {str(e)}"
        )

@api_router.get("/health")
async def health_check():
    """健康检查"""
    return {"status": "healthy", "message": "Face Battle API is running!"}
