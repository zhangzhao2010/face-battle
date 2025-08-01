import math
from app.core.config import settings

class EloCalculator:
    """ELO积分计算器"""
    
    @staticmethod
    def calculate_score_change(winner_score: int, loser_score: int) -> tuple[int, int]:
        """
        计算积分变化
        
        Args:
            winner_score: 获胜者当前积分
            loser_score: 失败者当前积分
            
        Returns:
            tuple: (获胜者积分变化, 失败者积分变化)
        """
        # 计算期望胜率
        expected_winner = 1 / (1 + math.pow(10, (loser_score - winner_score) / 400))
        expected_loser = 1 / (1 + math.pow(10, (winner_score - loser_score) / 400))
        
        # 计算积分变化（获胜者实际结果为1，失败者为0）
        winner_change = int(settings.K_FACTOR * (1 - expected_winner))
        loser_change = int(settings.K_FACTOR * (0 - expected_loser))
        
        # 限制积分变化范围
        winner_change = max(settings.MIN_SCORE_CHANGE, 
                           min(settings.MAX_SCORE_CHANGE, winner_change))
        loser_change = max(-settings.MAX_SCORE_CHANGE, 
                          min(-settings.MIN_SCORE_CHANGE, loser_change))
        
        return winner_change, loser_change
    
    @staticmethod
    def apply_score_change(current_score: int, change: int) -> int:
        """
        应用积分变化，确保积分不低于最小值
        
        Args:
            current_score: 当前积分
            change: 积分变化
            
        Returns:
            int: 新积分
        """
        new_score = current_score + change
        return max(settings.MIN_SCORE, new_score)
