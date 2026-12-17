import type { CatalogAlbumSummary, CatalogArtistSummary } from "@/features/catalog/types";

export type CatalogSearchSongHit = {
  id: number;
  original_name: string;
  artists: string[];
  album_title: string;
  thumbnail_300: string;
};

export type CatalogSearchLanguageHit = {
  id: number;
  name: string;
};

export type CatalogSearchResponse = {
  query: string;
  actor?: CatalogArtistSummary;
  language?: CatalogSearchLanguageHit;
  artists: CatalogArtistSummary[];
  albums: CatalogAlbumSummary[];
  songs: CatalogSearchSongHit[];
  actors: CatalogArtistSummary[];
  languages: CatalogSearchLanguageHit[];
};