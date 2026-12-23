export type MatchStatus =
  | 'UPCOMING'
  | 'LIVE'
  | 'COMPLETED'
  | 'POSTPONED'
  | 'CANCELLED';

export interface Match {
  id: number;
  sport: number;
  sport_name: string;
  home_team: number;
  home_team_name: string;
  away_team: number;
  away_team_name: string;
  competition: number;
  competition_name: string;
  venue?: string;
  start_time: string;
  status: MatchStatus;
  home_score?: number | null;
  away_score?: number | null;
  is_featured: boolean;
}