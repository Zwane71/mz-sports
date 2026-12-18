
export type MatchStatus =
  | 'UPCOMING'
  | 'LIVE'
  | 'COMPLETED'
  | 'POSTPONED'
  | 'CANCELLED';

export interface Match {
  id: number;
  home_team: number;
  away_team: number;
  competition: number;
  venue?: string;
  start_time: string;
  status: MatchStatus;
  home_score?: number;
  away_score?: number;
  is_featured: boolean;
}
