import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CandidateProfile from '@/components/profile/CandidateProfile';

interface CandidatePageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: CandidatePageProps): Promise<Metadata> {
  const { id } = await params;
  const candidateId = parseInt(id);
  
  if (isNaN(candidateId)) {
    return {
      title: '候选人不存在 - 颜值PK',
    };
  }

  // 在实际应用中，这里可以调用API获取候选人信息来生成更准确的metadata
  return {
    title: `候选人详情 - 颜值PK`,
    description: `查看候选人的详细信息、积分变化和比较历史`,
  };
}

export default async function CandidatePage({ params }: CandidatePageProps) {
  const { id } = await params;
  const candidateId = parseInt(id);
  
  if (isNaN(candidateId)) {
    notFound();
  }

  return <CandidateProfile candidateId={candidateId} />;
}
