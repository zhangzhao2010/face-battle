from sqlalchemy import Column, Integer, String, Text, DateTime, Float
from sqlalchemy.sql import func
from app.database import Base

class Candidate(Base):
    __tablename__ = "candidates"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    age = Column(Integer, nullable=False)
    description = Column(Text, nullable=True)
    photo = Column(String(255), nullable=False)
    score = Column(Integer, default=1000, nullable=False, index=True)
    total_votes = Column(Integer, default=0, nullable=False)
    wins = Column(Integer, default=0, nullable=False)
    losses = Column(Integer, default=0, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    
    @property
    def win_rate(self) -> float:
        """计算胜率"""
        if self.total_votes == 0:
            return 0.0
        return round((self.wins / self.total_votes) * 100, 1)
    
    def __repr__(self):
        return f"<Candidate(id={self.id}, name='{self.name}', score={self.score})>"
