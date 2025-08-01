'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Crown, Medal, Award, Trophy } from 'lucide-react';
import { Candidate } from '@/types/candidate';
import { cn, formatScore, formatWinRate, getImagePlaceholder } from '@/lib/utils';

interface RankingTableProps {
  candidates: Candidate[];
  loading?: boolean;
  currentPage: number;
  itemsPerPage: number;
  className?: string;
}

export default function RankingTable({
  candidates,
  loading = false,
  currentPage,
  itemsPerPage,
  className,
}: RankingTableProps) {
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const handleImageError = (candidateId: number) => {
    setImageErrors(prev => new Set(prev).add(candidateId));
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return null;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'text-yellow-600 font-bold';
      case 2:
        return 'text-gray-600 font-semibold';
      case 3:
        return 'text-amber-600 font-semibold';
      default:
        return 'text-gray-900';
    }
  };

  if (loading && !candidates.length) {
    return (
      <div className="card overflow-hidden">
        <div className="animate-pulse">
          <div className="bg-gray-50 px-6 py-3">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          </div>
          {Array.from({ length: 10 }).map((_, index) => (
            <div key={index} className="border-t border-gray-200 px-6 py-4">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/6"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
                <div className="h-4 bg-gray-200 rounded w-12"></div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('card overflow-hidden', className)}>
      <div className="overflow-x-auto">
        <table className="ranking-table">
          <thead>
            <tr>
              <th className="text-left">排名</th>
              <th className="text-left">候选人</th>
              <th className="text-right">积分</th>
              <th className="text-right">胜率</th>
              <th className="text-right">总票数</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate, index) => {
              const globalRank = (currentPage - 1) * itemsPerPage + index + 1;
              const hasImageError = imageErrors.has(candidate.id);
              const photoUrl = hasImageError ? getImagePlaceholder(100, 100) : candidate.photo;
              
              return (
                <tr key={candidate.id} className={cn(loading && 'opacity-50')}>
                  {/* 排名 */}
                  <td>
                    <div className="flex items-center space-x-2">
                      {getRankIcon(globalRank)}
                      <span className={cn('text-lg font-medium', getRankColor(globalRank))}>
                        #{globalRank}
                      </span>
                    </div>
                  </td>

                  {/* 候选人信息 */}
                  <td>
                    <div className="flex items-center space-x-3">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src={photoUrl}
                          alt={candidate.name}
                          fill
                          className="object-cover object-top-center"
                          onError={() => handleImageError(candidate.id)}
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <Link
                          href={`/candidates/${candidate.id}`}
                          className="font-medium text-gray-900 hover:text-primary-600 transition-colors"
                        >
                          {candidate.name}
                        </Link>
                        {candidate.age && (
                          <p className="text-sm text-gray-500">{candidate.age}岁</p>
                        )}
                        {candidate.description && (
                          <p className="text-xs text-gray-400 max-w-xs truncate">
                            {candidate.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* 积分 */}
                  <td className="text-right">
                    <span className="text-lg font-semibold text-gray-900">
                      {formatScore(candidate.score)}
                    </span>
                  </td>

                  {/* 胜率 */}
                  <td className="text-right">
                    {candidate.win_rate !== undefined ? (
                      <span className={cn(
                        'font-medium',
                        candidate.win_rate >= 60 ? 'text-green-600' :
                        candidate.win_rate >= 40 ? 'text-yellow-600' : 'text-red-600'
                      )}>
                        {formatWinRate(candidate.win_rate)}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>

                  {/* 总票数 */}
                  <td className="text-right">
                    <span className="text-gray-600">
                      {candidate.total_votes?.toLocaleString() || 0}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 空状态 */}
      {!loading && candidates.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">
            <Trophy className="h-12 w-12 mx-auto" />
          </div>
          <p className="text-gray-500">暂无排行榜数据</p>
        </div>
      )}
    </div>
  );
}
