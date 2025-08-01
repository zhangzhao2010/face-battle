from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database import Base

class Vote(Base):
    __tablename__ = "votes"
    
    id = Column(Integer, primary_key=True, index=True)
    winner_id = Column(Integer, ForeignKey("candidates.id"), nullable=False, index=True)
    loser_id = Column(Integer, ForeignKey("candidates.id"), nullable=False, index=True)
    user_ip = Column(String(45), nullable=False, index=True)  # 支持IPv6
    winner_score_change = Column(Integer, nullable=False)
    loser_score_change = Column(Integer, nullable=False)
    winner_score_before = Column(Integer, nullable=False)
    loser_score_before = Column(Integer, nullable=False)
    winner_score_after = Column(Integer, nullable=False)
    loser_score_after = Column(Integer, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), index=True)
    
    # 关联关系
    winner = relationship("Candidate", foreign_keys=[winner_id])
    loser = relationship("Candidate", foreign_keys=[loser_id])
    
    def __repr__(self):
        return f"<Vote(id={self.id}, winner_id={self.winner_id}, loser_id={self.loser_id})>"
