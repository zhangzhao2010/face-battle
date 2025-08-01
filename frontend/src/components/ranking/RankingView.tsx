'use client';

import { useState, useEffect, useCallback } from 'react';
import { Trophy, Users, TrendingUp, RefreshCw } from 'lucide-react';
import { Candidate } from '@/types/candidate';
import { PaginationParams } from '@/types/api';
import { candidateApi } from '@/lib/api';
import { cn, formatScore } from '@/lib/utils';
import RankingTable from './RankingTable';
import Pagination, { PaginationInfo } from '../common/Pagination';
import ErrorMessage from '../common/ErrorMessage';
import { PageLoading } from '../common/Loading';

interface RankingViewProps {
  className?: string;
}

export default function RankingView({ className }: RankingViewProps) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // 分页参数
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
  });
  
  const [paginationParams, setPaginationParams] = useState<PaginationParams>({
    page: 1,
    limit: 20,
  });

  // 获取排行榜数据
  const fetchRankingData = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }
      setError(null);

      const response = await candidateApi.getRanking(paginationParams);

      if (response.success && response.data) {
        setCandidates(response.data.candidates);
        setPagination({
          total: response.data.total,
          page: response.data.page,
          limit: response.data.limit,
        });
      } else {
        setError(response.error?.message || '获取排行榜失败');
      }
    } catch (err: unknown) {
      const error = err as { error?: { message?: string } };
      setError(error.error?.message || '网络错误，请稍后重试');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [paginationParams]);

  // 处理分页变化
  const handlePageChange = useCallback((page: number) => {
    setPaginationParams(prev => ({
      ...prev,
      page,
    }));
  }, []);

  // 刷新数据
  const handleRefresh = useCallback(() => {
    fetchRankingData(false);
  }, [fetchRankingData]);

  // 监听参数变化，重新获取数据
  useEffect(() => {
    fetchRankingData();
  }, [fetchRankingData]);

  if (loading) {
    return <PageLoading text="正在加载排行榜..." />;
  }

  if (error && !candidates.length) {
    return (
      <div className="min-h-[600px] flex items-center justify-center">
        <ErrorMessage
          message={error}
          onRetry={() => fetchRankingData()}
        />
      </div>
    );
  }

  const totalPages = Math.ceil(pagination.total / pagination.limit);

  return (
    <div className={cn('w-full max-w-7xl mx-auto px-4 py-8', className)}>
      {/* 页面标题 */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              颜值排行榜
            </h1>
            <p className="text-gray-600">
              基于ELO评分算法的实时排名
            </p>
          </div>
          
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="btn-outline inline-flex items-center space-x-2"
          >
            <RefreshCw className={cn('h-4 w-4', refreshing && 'animate-spin')} />
            <span>刷新</span>
          </button>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="card p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Users className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">总候选人</p>
                <p className="text-xl font-semibold text-gray-900">
                  {pagination.total}
                </p>
              </div>
            </div>
          </div>

          {candidates.length > 0 && (
            <>
              <div className="card p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Trophy className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">榜首积分</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {formatScore(candidates[0]?.score || 0)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-secondary-100 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-secondary-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">榜首胜率</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {candidates[0]?.win_rate?.toFixed(1) || '0.0'}%
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 错误提示 */}
      {error && (
        <div className="mb-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* 排行榜表格 */}
      <div className="mb-6">
        <RankingTable
          candidates={candidates}
          loading={refreshing}
          currentPage={pagination.page}
          itemsPerPage={pagination.limit}
        />
      </div>

      {/* 分页控件 */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <PaginationInfo
            currentPage={pagination.page}
            totalPages={totalPages}
            totalItems={pagination.total}
            itemsPerPage={pagination.limit}
          />
          
          <Pagination
            currentPage={pagination.page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {/* 说明文字 */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          排行榜基于ELO评分算法实时更新，积分反映候选人的相对魅力值
        </p>
        <p className="mt-1">
          点击候选人姓名可查看详细信息
        </p>
      </div>
    </div>
  );
}
