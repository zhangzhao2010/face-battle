from datetime import datetime, timedelta
from typing import Optional
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.vote import Vote
from app.models.candidate import Candidate
from app.schemas.vote import VoteRequest, VoteResponse
from app.services.elo_calculator import EloCalculator
from app.services.candidate_service import CandidateService
from app.core.config import settings

class VoteService:
    """投票服务"""
    
    @staticmethod
    def check_rate_limit(db: Session, user_ip: str) -> bool:
        """
        检查投票频率限制
        
        Args:
            db: 数据库会话
            user_ip: 用户IP地址
            
        Returns:
            bool: True表示可以投票，False表示超出限制
        """
        # 计算一分钟前的时间
        one_minute_ago = datetime.utcnow() - timedelta(minutes=1)
        
        # 查询该IP在过去一分钟内的投票次数
        vote_count = db.query(func.count(Vote.id)).filter(
            Vote.user_ip == user_ip,
            Vote.created_at >= one_minute_ago
        ).scalar()
        
        return vote_count < settings.VOTE_RATE_LIMIT
    
    @staticmethod
    def process_vote(db: Session, vote_request: VoteRequest) -> Optional[VoteResponse]:
        """
        处理投票
        
        Args:
            db: 数据库会话
            vote_request: 投票请求
            
        Returns:
            VoteResponse: 投票响应，如果处理失败则返回None
        """
        # 检查频率限制
        if not VoteService.check_rate_limit(db, vote_request.user_ip):
            return None
        
        # 获取候选人
        winner = CandidateService.get_candidate_by_id(db, vote_request.winner_id)
        loser = CandidateService.get_candidate_by_id(db, vote_request.loser_id)
        
        if not winner or not loser or winner.id == loser.id:
            return None
        
        # 记录投票前的积分
        winner_score_before = winner.score
        loser_score_before = loser.score
        
        # 计算积分变化
        winner_change, loser_change = EloCalculator.calculate_score_change(
            winner.score, loser.score
        )
        
        # 计算新积分
        winner_score_after = EloCalculator.apply_score_change(winner.score, winner_change)
        loser_score_after = EloCalculator.apply_score_change(loser.score, loser_change)
        
        # 创建投票记录
        vote = Vote(
            winner_id=winner.id,
            loser_id=loser.id,
            user_ip=vote_request.user_ip,
            winner_score_change=winner_change,
            loser_score_change=loser_change,
            winner_score_before=winner_score_before,
            loser_score_before=loser_score_before,
            winner_score_after=winner_score_after,
            loser_score_after=loser_score_after
        )
        
        db.add(vote)
        
        # 更新候选人统计信息
        CandidateService.update_candidate_stats(
            db, winner, loser, winner_change, loser_change
        )
        
        return VoteResponse(
            winner_score_change=winner_change,
            loser_score_change=loser_change,
            winner_new_score=winner_score_after,
            loser_new_score=loser_score_after
        )
    
    @staticmethod
    def get_vote_history(db: Session, limit: int = 100) -> list[Vote]:
        """
        获取投票历史
        
        Args:
            db: 数据库会话
            limit: 限制数量
            
        Returns:
            list[Vote]: 投票历史列表
        """
        return db.query(Vote).order_by(Vote.created_at.desc()).limit(limit).all()
