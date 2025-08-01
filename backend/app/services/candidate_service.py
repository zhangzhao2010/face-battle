import random
from typing import List, Optional, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import func, desc

from app.models.candidate import Candidate
from app.schemas.candidate import CandidateResponse, CandidateDetail, BattlePair
from app.schemas.ranking import RankingItem, RankingResponse

class CandidateService:
    """候选人服务"""
    
    @staticmethod
    def get_battle_pair(db: Session) -> Optional[BattlePair]:
        """
        获取对战候选人对
        
        Args:
            db: 数据库会话
            
        Returns:
            BattlePair: 候选人对，如果候选人不足则返回None
        """
        # 获取所有候选人
        candidates = db.query(Candidate).all()
        
        if len(candidates) < 2:
            return None
        
        # 随机选择两个不同的候选人
        selected = random.sample(candidates, 2)
        
        return BattlePair(
            candidate1=CandidateResponse.model_validate(selected[0]),
            candidate2=CandidateResponse.model_validate(selected[1])
        )
    
    @staticmethod
    def get_candidate_by_id(db: Session, candidate_id: int) -> Optional[Candidate]:
        """
        根据ID获取候选人
        
        Args:
            db: 数据库会话
            candidate_id: 候选人ID
            
        Returns:
            Candidate: 候选人对象，如果不存在则返回None
        """
        return db.query(Candidate).filter(Candidate.id == candidate_id).first()
    
    @staticmethod
    def get_candidate_detail(db: Session, candidate_id: int) -> Optional[CandidateDetail]:
        """
        获取候选人详细信息
        
        Args:
            db: 数据库会话
            candidate_id: 候选人ID
            
        Returns:
            CandidateDetail: 候选人详细信息，如果不存在则返回None
        """
        candidate = CandidateService.get_candidate_by_id(db, candidate_id)
        if not candidate:
            return None
        
        # 计算排名
        rank = db.query(func.count(Candidate.id)).filter(
            Candidate.score > candidate.score
        ).scalar() + 1
        
        detail = CandidateDetail.model_validate(candidate)
        detail.rank = rank
        
        return detail
    
    @staticmethod
    def get_ranking(db: Session, page: int = 1, limit: int = 20) -> RankingResponse:
        """
        获取排行榜
        
        Args:
            db: 数据库会话
            page: 页码
            limit: 每页数量
            
        Returns:
            RankingResponse: 排行榜响应
        """
        # 限制每页数量
        limit = min(limit, 100)
        offset = (page - 1) * limit
        
        # 获取总数
        total = db.query(func.count(Candidate.id)).scalar()
        
        # 获取排序后的候选人
        candidates = db.query(Candidate).order_by(
            desc(Candidate.score),
            desc(Candidate.wins),
            Candidate.id
        ).offset(offset).limit(limit).all()
        
        # 构建排行榜项目
        ranking_items = []
        for i, candidate in enumerate(candidates):
            rank = offset + i + 1
            item = RankingItem(
                rank=rank,
                id=candidate.id,
                name=candidate.name,
                photo=candidate.photo,
                score=candidate.score,
                total_votes=candidate.total_votes,
                win_rate=candidate.win_rate
            )
            ranking_items.append(item)
        
        return RankingResponse(
            total=total,
            page=page,
            limit=limit,
            candidates=ranking_items
        )
    
    @staticmethod
    def update_candidate_stats(db: Session, winner: Candidate, loser: Candidate, 
                             winner_score_change: int, loser_score_change: int):
        """
        更新候选人统计信息
        
        Args:
            db: 数据库会话
            winner: 获胜者
            loser: 失败者
            winner_score_change: 获胜者积分变化
            loser_score_change: 失败者积分变化
        """
        # 更新获胜者
        winner.score += winner_score_change
        winner.total_votes += 1
        winner.wins += 1
        
        # 更新失败者
        loser.score += loser_score_change  # loser_score_change是负数
        loser.total_votes += 1
        loser.losses += 1
        
        # 确保积分不低于最小值
        winner.score = max(0, winner.score)
        loser.score = max(0, loser.score)
        
        db.commit()
