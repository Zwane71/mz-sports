
export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  featured_image?: string;
  author?: string;
  published_at?: string;
  is_published: boolean;
}
