export interface Candidate {
  id: number;
  name: string;
  age?: number;
  description?: string;
  photo: string;
  score: number;
  total_votes?: number;
  wins?: number;
  losses?: number;
  win_rate?: number;
  rank?: number;
}

export interface BattlePair {
  candidate1: Candidate;
  candidate2: Candidate;
}

export interface RankingResponse {
  total: number;
  page: number;
  limit: number;
  candidates: Candidate[];
}

export interface CandidateDetailResponse {
  id: number;
  name: string;
  age: number;
  description: string;
  photo: string;
  score: number;
  total_votes: number;
  wins: number;
  losses: number;
  win_rate: number;
  rank: number;
}
