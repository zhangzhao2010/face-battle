'use client';

import { useState, useEffect, useCallback } from 'react';
import { Zap, Trophy, RefreshCw } from 'lucide-react';
import { Candidate } from '@/types/candidate';
import { battleApi } from '@/lib/api';
import { cn, storage, STORAGE_KEYS } from '@/lib/utils';
import CandidateCard from './CandidateCard';
import ErrorMessage from '../common/ErrorMessage';
import { PageLoading } from '../common/Loading';

interface ComparisonViewProps {
  className?: string;
}

export default function ComparisonView({ className }: ComparisonViewProps) {
  const [candidate1, setCandidate1] = useState<Candidate | null>(null);
  const [candidate2, setCandidate2] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [voteCount, setVoteCount] = useState(0);
  
  // 记录上一次的候选人对，避免重复
  const [lastPair, setLastPair] = useState<{
    id1: number;
    id2: number;
  } | null>(null);

  // 从localStorage加载投票次数
  useEffect(() => {
    const savedVoteCount = storage.getNumber(STORAGE_KEYS.VOTE_COUNT, 0);
    setVoteCount(savedVoteCount);
  }, []);

  // 保存投票次数到localStorage
  const incrementVoteCount = useCallback(() => {
    setVoteCount(prev => {
      const newCount = prev + 1;
      storage.setNumber(STORAGE_KEYS.VOTE_COUNT, newCount);
      return newCount;
    });
  }, []);

  // 重置投票次数（可选功能，用于测试或重置）
  const resetVoteCount = useCallback(() => {
    setVoteCount(0);
    storage.remove(STORAGE_KEYS.VOTE_COUNT);
  }, []);

  // 检查是否是相同的候选人对
  const isSamePair = (newCandidate1: Candidate, newCandidate2: Candidate, lastPairRef: { id1: number; id2: number } | null) => {
    if (!lastPairRef) return false;
    
    return (
      (newCandidate1.id === lastPairRef.id1 && newCandidate2.id === lastPairRef.id2) ||
      (newCandidate1.id === lastPairRef.id2 && newCandidate2.id === lastPairRef.id1)
    );
  };

  // 获取对战候选人对
  const fetchBattle = useCallback(async (maxRetries = 3) => {
    try {
      setLoading(true);
      setError(null);
      
      let attempts = 0;
      let response;
      let newCandidate1, newCandidate2;
      
      // 最多尝试几次，避免获取到相同的候选人对
      do {
        response = await battleApi.getBattle();
        
        if (!response.success || !response.data) {
          setError(response.error?.message || '获取候选人失败');
          return;
        }
        
        newCandidate1 = response.data.candidate1;
        newCandidate2 = response.data.candidate2;
        attempts++;
        
        // 如果是相同的候选人对且还有重试次数，继续尝试
        if (isSamePair(newCandidate1, newCandidate2, lastPair) && attempts < maxRetries) {
          // 短暂延迟后重试
          await new Promise(resolve => setTimeout(resolve, 200));
          continue;
        }
        
        break;
      } while (attempts < maxRetries);
      
      // 如果最终还是相同的候选人对，给出提示但仍然显示
      if (isSamePair(newCandidate1, newCandidate2, lastPair)) {
        console.warn('获取到了相同的候选人对，可能是候选人数量较少');
      }
      
      setCandidate1(newCandidate1);
      setCandidate2(newCandidate2);
      
      // 更新上一次的候选人对记录
      setLastPair({
        id1: newCandidate1.id,
        id2: newCandidate2.id,
      });
      
    } catch (err: unknown) {
      const error = err as { error?: { message?: string } };
      setError(error.error?.message || '网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  }, []); // 移除依赖项，避免无限循环

  // 提交投票
  const handleVote = useCallback(async (winner: Candidate) => {
    if (!candidate1 || !candidate2 || voting) return;

    const loser = winner.id === candidate1.id ? candidate2 : candidate1;

    try {
      setVoting(true);
      
      const response = await battleApi.vote(winner.id, loser.id);

      if (response.success && response.data) {
        // 更新投票次数并保存到localStorage
        incrementVoteCount();
        
        // 直接获取新的对战候选人对
        fetchBattle();
      } else {
        setError(response.error?.message || '投票失败');
      }
    } catch (err: unknown) {
      const error = err as { error?: { message?: string } };
      setError(error.error?.message || '投票失败，请稍后重试');
    } finally {
      setVoting(false);
    }
  }, [candidate1, candidate2, voting, fetchBattle]);

  // 键盘快捷键支持
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!candidate1 || !candidate2 || voting) return;

      switch (event.key) {
        case 'ArrowLeft':
        case '1':
          event.preventDefault();
          handleVote(candidate1);
          break;
        case 'ArrowRight':
        case '2':
          event.preventDefault();
          handleVote(candidate2);
          break;
        case ' ':
        case 'r':
          event.preventDefault();
          fetchBattle();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [candidate1, candidate2, voting, handleVote, fetchBattle]);

  // 初始化加载
  useEffect(() => {
    fetchBattle();
  }, [fetchBattle]);

  if (loading) {
    return <PageLoading text="正在加载对战候选人..." />;
  }

  if (error) {
    return (
      <div className="min-h-[600px] flex items-center justify-center">
        <ErrorMessage
          message={error}
          onRetry={fetchBattle}
        />
      </div>
    );
  }

  if (!candidate1 || !candidate2) {
    return (
      <div className="min-h-[600px] flex items-center justify-center">
        <ErrorMessage
          message="暂无候选人数据"
          onRetry={fetchBattle}
        />
      </div>
    );
  }

  return (
    <div className={cn('w-full max-w-6xl mx-auto px-4 py-8', className)}>
      {/* 标题和统计 */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          颜值PK大赛
        </h1>
        <p className="text-gray-600 mb-4">
          选择你认为更有魅力的候选人
        </p>
        
        {voteCount > 0 && (
          <div className="inline-flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium">
            <Trophy className="h-4 w-4" />
            <span>你已经投票 {voteCount} 次</span>
            {/* 开发环境下显示重置按钮 */}
            {process.env.NODE_ENV === 'development' && (
              <button
                onClick={resetVoteCount}
                className="ml-2 text-xs text-gray-500 hover:text-gray-700 underline"
                title="重置投票次数"
              >
                重置
              </button>
            )}
          </div>
        )}
      </div>

      {/* 对战区域 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 relative">
        {/* VS 标识 */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
          <div className="bg-white rounded-full shadow-lg p-4 border-4 border-primary-200">
            <Zap className="h-8 w-8 text-primary-600" />
          </div>
        </div>

        <div
          className={cn(
            'animate-fade-in md:animate-[slideInLeft_0.5s_ease-out]',
            voting && 'pointer-events-none opacity-75'
          )}
        >
          <CandidateCard
            candidate={candidate1}
            onSelect={handleVote}
            isLoading={voting}
            showVoteButton
          />
        </div>

        <div
          className={cn(
            'animate-fade-in md:animate-[slideInRight_0.5s_ease-out]',
            voting && 'pointer-events-none opacity-75'
          )}
        >
          <CandidateCard
            candidate={candidate2}
            onSelect={handleVote}
            isLoading={voting}
            showVoteButton
          />
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="flex flex-col items-center space-y-4">
        <button
          onClick={() => fetchBattle()}
          disabled={voting}
          className="btn-outline inline-flex items-center space-x-2"
        >
          <RefreshCw className={cn('h-4 w-4', voting && 'animate-spin')} />
          <span>换一对候选人</span>
        </button>

        {/* 快捷键提示 */}
        <div className="text-center text-sm text-gray-500">
          <p className="mb-1">快捷键操作：</p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="inline-flex items-center space-x-1">
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">←</kbd>
              <span>或</span>
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">1</kbd>
              <span>选择左边</span>
            </span>
            <span className="inline-flex items-center space-x-1">
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">→</kbd>
              <span>或</span>
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">2</kbd>
              <span>选择右边</span>
            </span>
            <span className="inline-flex items-center space-x-1">
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">空格</kbd>
              <span>或</span>
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">R</kbd>
              <span>换一对</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
