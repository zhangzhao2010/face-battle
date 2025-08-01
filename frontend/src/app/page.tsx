import type { Metadata } from 'next';
import ComparisonView from '@/components/comparison/ComparisonView';

export const metadata: Metadata = {
  title: '颜值PK - 开始比较',
  description: '选择你认为更有魅力的候选人，参与颜值PK大赛，影响实时排行榜',
};

export default function HomePage() {
  return <ComparisonView />;
}
