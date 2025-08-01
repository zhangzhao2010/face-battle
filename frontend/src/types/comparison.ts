export interface VoteRequest {
  winner_id: number;
  loser_id: number;
  user_ip?: string;
}

export interface VoteResponse {
  winner_score_change: number;
  loser_score_change: number;
  winner_new_score: number;
  loser_new_score: number;
}
