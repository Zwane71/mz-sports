import { apiRequest } from './api';
import type { Video } from '@/types';

export async function getVideos(): Promise<Video[]> {
  return apiRequest<Video[]>('/videos/');
}

export async function getVideoById(id: number): Promise<Video> {
  return apiRequest<Video>(`/videos/${id}/`);
}

export async function getMatchVideos(matchId: number): Promise<Video[]> {
  return apiRequest<Video[]>(`/matches/${matchId}/videos/`);
}
