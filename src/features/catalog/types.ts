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
  url: string;
  artists: string[];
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