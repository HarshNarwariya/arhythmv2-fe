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

export type CatalogRecommendedSong = {
  id: number;
  title: string;
  duration: number | null;
  artists: string[];
  album_id: number;
  album_title: string;
  thumbnail_300: string;
  thumbnail_1200: string;
};

export type RecommendedForTodayResponse = {
  results: CatalogRecommendedSong[];
};