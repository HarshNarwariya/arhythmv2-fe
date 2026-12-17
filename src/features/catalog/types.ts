export type CatalogAlbumSummary = {
  id: number;
  title: string;
  year: number;
  thumbnail_300: string;
  thumbnail_1200: string;
  artists: string[];
};

export type PopularAlbumsAndSinglesResponse = {
  results: CatalogAlbumSummary[];
};

export type CatalogArtistSummary = {
  id: number;
  name: string;
  thumbnail_300: string;
  thumbnail_1200: string;
};

export type PopularArtistsResponse = {
  results: CatalogArtistSummary[];
};

export type CatalogPlaybackSong = {
  id: number;
  original_name: string;
  duration: number | null;
  count: number;
  url: string;
  artists: string[];
  artist_ids: number[];
  album_id: number;
  album_title: string;
  thumbnail_300: string;
  thumbnail_1200: string;
};

/** @deprecated Use CatalogPlaybackSong */
export type CatalogRecommendedSong = CatalogPlaybackSong;

export type RecommendedForTodayResponse = {
  results: CatalogPlaybackSong[];
};

export type CatalogPlaybackSongListResponse = {
  results: CatalogPlaybackSong[];
};

export type CatalogPlaylistDetail = {
  id: number;
  name: string;
  privacy_type: string;
  owner_name: string;
  thumbnail_300: string;
  song_count: number;
  total_duration_seconds: number | null;
  created_at: string;
  updated_at: string;
};