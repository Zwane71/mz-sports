import { apiRequest } from './api';
import type { NewsArticle } from '@/types';

export async function getNews(): Promise<NewsArticle[]> {
  return apiRequest<NewsArticle[]>('/news/');
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle> {
  return apiRequest<NewsArticle>(`/news/${slug}/`);
}
