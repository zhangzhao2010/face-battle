'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, User, TrendingUp, Vote } from 'lucide-react';
import { Candidate } from '@/types/candidate';
import { cn, formatScore, formatWinRate, getImagePlaceholder } from '@/lib/utils';

interface CandidateCardProps {
  candidate: Candidate;
  onSelect: (candidate: Candidate) => void;
  isLoading?: boolean;
  showVoteButton?: boolean;
  className?: string;
}

export default function CandidateCard({
  candidate,
  onSelect,
  isLoading = false,
  showVoteButton = false,
  className,
}: CandidateCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleClick = () => {
    if (!isLoading) {
      onSelect(candidate);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={cn(
        'candidate-card group',
        isLoading && 'pointer-events-none opacity-50',
        className
      )}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`选择 ${candidate.name}`}
    >
      {/* 图片容器 */}
      <div className="relative aspect-[3/4] overflow-hidden">
        {imageLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="loading-spinner" />
          </div>
        )}
        
        <Image
          src={imageError ? getImagePlaceholder() : candidate.photo}
          alt={candidate.name}
          fill
          className={cn(
            'object-cover object-top-center transition-transform duration-300 group-hover:scale-110',
            imageLoading && 'opacity-0'
          )}
          onLoad={() => setImageLoading(false)}
          onError={() => {
            setImageError(true);
            setImageLoading(false);
          }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority
        />

        {/* 悬停时的选择提示 */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="rounded-full bg-white/90 p-3 backdrop-blur-sm">
            <Heart className="h-6 w-6 text-primary-600" />
          </div>
        </div>

        {/* 分数标签 */}
        <div className="absolute top-3 right-3 rounded-full bg-black/50 px-3 py-1 text-sm font-medium text-white backdrop-blur-sm">
          {formatScore(candidate.score)}
        </div>
      </div>

      {/* 候选人信息 */}
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">{candidate.name}</h3>
          {candidate.age && (
            <span className="text-sm text-gray-500">{candidate.age}岁</span>
          )}
        </div>

        {/* 统计信息 */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          {candidate.win_rate !== undefined && (
            <div className="flex items-center space-x-1">
              <TrendingUp className="h-4 w-4" />
              <span>胜率 {formatWinRate(candidate.win_rate)}</span>
            </div>
          )}
          
          {candidate.total_votes !== undefined && (
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>{candidate.total_votes} 票</span>
            </div>
          )}
        </div>

        {/* 描述 */}
        {candidate.description && (
          <p className="text-sm text-gray-600 text-ellipsis-2 mb-3">
            {candidate.description}
          </p>
        )}

        {/* 投票按钮 */}
        {showVoteButton && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
            disabled={isLoading}
            className="w-full btn-primary flex items-center justify-center space-x-2"
          >
            <Vote className="h-4 w-4" />
            <span>投票给TA</span>
          </button>
        )}
      </div>

      {/* 加载状态覆盖层 */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80">
          <div className="loading-spinner" />
        </div>
      )}
    </div>
  );
}
