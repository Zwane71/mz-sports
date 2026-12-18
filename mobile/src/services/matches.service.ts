import { apiRequest } from './api';
import type { Match } from '@/types';

export async function getMatches(): Promise<Match[]> {
  return apiRequest<Match[]>('/matches/');
}

export async function getMatchById(id: number): Promise<Match> {
  return apiRequest<Match>(`/matches/${id}/`);
}
