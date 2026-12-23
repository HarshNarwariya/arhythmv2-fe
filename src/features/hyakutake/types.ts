export type HyakutakeAlbum = {
  id: number;
  title: string;
  thumbnail_id: string;
  description: string;
  created_at: string;
  updated_at: string;
};

export type HyakutakeAlbumListResponse = {
  results: HyakutakeAlbum[];
};

export type HyakutakeMediaType = "video" | "audio" | "text" | "image";

export type HyakutakeMedia = {
  id: number;
  title: string;
  media_type: HyakutakeMediaType;
  file_id: string;
  thumbnail_id: string;
  album_id: number;
  album_title: string;
  duration_seconds: number | null;
  created_at: string;
  updated_at: string;
};

export type HyakutakeMediaListResponse = {
  results: HyakutakeMedia[];
};