export type HyakutakeMediaType = "video" | "audio" | "text" | "image" | "pdf";

export type HyakutakeMediaTypeCounts = Record<HyakutakeMediaType, number>;

export type HyakutakeAlbum = {
  id: number;
  title: string;
  thumbnail_id: string;
  description: string;
  created_at: string;
  updated_at: string;
  media_count?: number;
  media_type_counts?: HyakutakeMediaTypeCounts;
};

export type HyakutakeAlbumListResponse = {
  results: HyakutakeAlbum[];
};

export type HyakutakePaginatedAlbumResponse = {
  count: number;
  page: number;
  page_size: number;
  total_pages: number;
  results: HyakutakeAlbum[];
};

export type HyakutakeMedia = {
  id: number;
  title: string;
  media_type: HyakutakeMediaType;
  file_id: string;
  thumbnail_id: string;
  text_content: string;
  album_id: number;
  album_title: string;
  duration_seconds: number | null;
  order: number;
  created_at: string;
  updated_at: string;
};

export type HyakutakeAlbumMediaFilter = HyakutakeMediaType | "all";

export type HyakutakeMediaListResponse = {
  results: HyakutakeMedia[];
};

export type HyakutakePaginatedMediaResponse = {
  count: number;
  page: number;
  page_size: number;
  total_pages: number;
  results: HyakutakeMedia[];
};

export type HyakutakeMediaPlaylistEntry = {
  id: number;
  title: string;
  media_type: HyakutakeMediaType;
  order: number;
  duration_seconds: number | null;
};

export type HyakutakeMediaPlaylistResponse = {
  results: HyakutakeMediaPlaylistEntry[];
};

export type HyakutakePlayOrder = "sequential" | "random";

export type HyakutakeSearchResponse = {
  query: string;
  albums: HyakutakeAlbum[];
  media: HyakutakeMedia[];
};

export type HyakutakeContinueWatchingEntry = {
  mediaId: number;
  albumId: number;
  albumTitle: string;
  title: string;
  mediaType: HyakutakeMediaType;
  thumbnailId: string;
  currentTimeSeconds: number;
  durationSeconds: number;
  updatedAt: string;
};

export type HyakutakeHistoryEntry = HyakutakeContinueWatchingEntry & {
  completed: boolean;
};