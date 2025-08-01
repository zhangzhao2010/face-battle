'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Trophy, 
  TrendingUp, 
  User, 
  Vote
} from 'lucide-react';
import { CandidateDetailResponse } from '@/types/candidate';
import { candidateApi } from '@/lib/api';
import { 
  cn, 
  formatScore, 
  formatWinRate, 
  getImagePlaceholder
} from '@/lib/utils';
import ErrorMessage from '../common/ErrorMessage';
import { PageLoading } from '../common/Loading';

interface CandidateProfileProps {
  candidateId: number;
  className?: string;
}

export default function CandidateProfile({ candidateId, className }: CandidateProfileProps) {
  const [candidate, setCandidate] = useState<CandidateDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  // 获取候选人详情
  const fetchCandidateDetail = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await candidateApi.getDetail(candidateId);

      if (response.success && response.data) {
        setCandidate(response.data);
      } else {
        setError(response.error?.message || '获取候选人信息失败');
      }
    } catch (err: unknown) {
      const error = err as { error?: { message?: string } };
      setError(error.error?.message || '网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  }, [candidateId]);

  // 处理图片错误
  const handleImageError = () => {
    setImageError(true);
  };

  // 初始化加载
  useEffect(() => {
    fetchCandidateDetail();
  }, [fetchCandidateDetail]);

  if (loading) {
    return <PageLoading text="正在加载候选人信息..." />;
  }

  if (error || !candidate) {
    return (
      <div className="min-h-[600px] flex items-center justify-center">
        <ErrorMessage
          message={error || '候选人不存在'}
          onRetry={fetchCandidateDetail}
        />
      </div>
    );
  }

  const photoUrl = imageError ? getImagePlaceholder() : candidate.photo;

  return (
    <div className={cn('w-full max-w-6xl mx-auto px-4 py-8', className)}>
      {/* 返回按钮 */}
      <div className="mb-6">
        <Link
          href="/ranking"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回排行榜</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 左侧：照片展示 */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
            <Image
              src={photoUrl}
              alt={candidate.name}
              fill
              className="object-cover object-top-center"
              onError={handleImageError}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* 右侧：候选人信息 */}
        <div className="space-y-6">
          {/* 基本信息 */}
          <div className="card p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{candidate.name}</h1>
            
            {/* 统计数据 */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-primary-50 rounded-lg">
                <div className="text-2xl font-bold text-primary-600">
                  {formatScore(candidate.score)}
                </div>
                <div className="text-sm text-gray-600">当前积分</div>
              </div>
              
              <div className="text-center p-4 bg-secondary-50 rounded-lg">
                <div className="text-2xl font-bold text-secondary-600">
                  #{candidate.rank}
                </div>
                <div className="text-sm text-gray-600">当前排名</div>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {formatWinRate(candidate.win_rate)}
                </div>
                <div className="text-sm text-gray-600">胜率</div>
              </div>
              
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {candidate.total_votes}
                </div>
                <div className="text-sm text-gray-600">总票数</div>
              </div>
            </div>

            {/* 详细信息 */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-600">
                <User className="h-5 w-5" />
                <span>{candidate.age} 岁</span>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-600">
                <Trophy className="h-5 w-5" />
                <span>胜场：{candidate.wins} / 负场：{candidate.losses}</span>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-600">
                <Vote className="h-5 w-5" />
                <span>总投票数：{candidate.total_votes}</span>
              </div>
            </div>

            {/* 个人描述 */}
            {candidate.description && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">个人简介</h3>
                <p className="text-gray-600 leading-relaxed">{candidate.description}</p>
              </div>
            )}
          </div>

          {/* 战绩统计 */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>战绩统计</span>
            </h2>

            <div className="space-y-4">
              {/* 胜负比例 */}
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>胜场 ({candidate.wins})</span>
                  <span>负场 ({candidate.losses})</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${candidate.total_votes > 0 ? (candidate.wins / candidate.total_votes) * 100 : 0}%` 
                    }}
                  ></div>
                </div>
              </div>

              {/* 积分信息 */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">
                    {formatScore(candidate.score)}
                  </div>
                  <div className="text-xs text-gray-500">当前积分</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">
                    {formatWinRate(candidate.win_rate)}
                  </div>
                  <div className="text-xs text-gray-500">胜率</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
