export type VideoType =
  | 'HIGHLIGHT'
  | 'FULL_MATCH'
  | 'REPLAY';

export type VideoStatus =
  | 'DRAFT'
  | 'PUBLISHED';

export interface Video {
  id: number;
  match: number;
  title: string;
  description?: string;
  video_type: VideoType;
  status: VideoStatus;
  video_url: string | null;
  external_video_url?: string;
  thumbnail_url?: string | null;
  duration?: number | null;
  published_at?: string;
}