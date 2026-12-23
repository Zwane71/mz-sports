export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  featured_image?: string | null;
  author?: number;
  author_name?: string;
  published_at?: string;
  status: 'DRAFT' | 'PUBLISHED';
}