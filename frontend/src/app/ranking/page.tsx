import type { Metadata } from 'next';
import RankingView from '@/components/ranking/RankingView';

export const metadata: Metadata = {
  title: '排行榜 - 颜值PK',
  description: '查看基于ELO评分算法的实时颜值排行榜，了解最受欢迎的候选人',
};

export default function RankingPage() {
  return <RankingView />;
}
