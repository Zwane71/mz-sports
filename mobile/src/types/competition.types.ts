
export interface Competition {
  id: number;
  name: string;
  slug: string;
  sport: number;
  season?: string;
  logo?: string;
  is_active: boolean;
}
