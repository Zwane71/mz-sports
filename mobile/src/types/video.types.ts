
export type VideoType =
  | 'HIGHLIGHT'
  | 'FULL_MATCH'
  | 'REPLAY';

export interface Video {
  id: number;
  match: number;
  title: string;
  description?: string;
  video_type: VideoType;
  video_url: string;
  thumbnail_url?: string;
  duration?: number;
  published_at?: string;
  is_published: boolean;
}
