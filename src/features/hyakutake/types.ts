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