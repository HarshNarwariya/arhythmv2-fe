import { apiClient } from "@/api/client";
import type {
  CatalogPlaybackSong,
  CatalogPlaybackSongListResponse,
  CatalogAlbumSummary,
  CatalogArtistSummary,
  CatalogPlaylistDetail,
  PopularAlbumsAndSinglesResponse,
  PopularArtistsResponse,
  RecommendedForTodayResponse,
} from "@/features/catalog/types";
import type { CatalogSearchResponse } from "@/features/search/types";

const CATALOG_PREFIX = "/catalog";

export type CatalogSearchParams = {
  q?: string;
  actor_id?: number;
  language_id?: number;
  limit?: number;
};

export const catalogApi = {
  search(params: CatalogSearchParams) {
    return apiClient.get<CatalogSearchResponse>(`${CATALOG_PREFIX}/search/`, {
      params,
    });
  },
  getPopularAlbumsAndSingles(limit = 12) {
    return apiClient.get<PopularAlbumsAndSinglesResponse>(
      `${CATALOG_PREFIX}/popular-albums-and-singles/`,
      { params: { limit } },
    );
  },
  getArtist(artistId: number) {
    return apiClient.get<CatalogArtistSummary>(`${CATALOG_PREFIX}/artists/${artistId}/`);
  },
  getAlbum(albumId: number) {
    return apiClient.get<CatalogAlbumSummary>(`${CATALOG_PREFIX}/albums/${albumId}/`);
  },
  getActor(actorId: number) {
    return apiClient.get<CatalogArtistSummary>(`${CATALOG_PREFIX}/actors/${actorId}/`);
  },
  getActorAlbums(actorId: number, limit = 24) {
    return apiClient.get<{ results: CatalogAlbumSummary[] }>(
      `${CATALOG_PREFIX}/actors/${actorId}/albums/`,
      { params: { limit } },
    );
  },
  getLanguage(languageId: number) {
    return apiClient.get<{ id: number; name: string }>(
      `${CATALOG_PREFIX}/languages/${languageId}/`,
    );
  },
  getLanguageTracks(languageId: number, limit = 200) {
    return apiClient.get<CatalogPlaybackSongListResponse>(
      `${CATALOG_PREFIX}/languages/${languageId}/tracks/`,
      { params: { limit } },
    );
  },
  getPopularArtists(limit = 12) {
    return apiClient.get<PopularArtistsResponse>(`${CATALOG_PREFIX}/popular-artists/`, {
      params: { limit },
    });
  },
  getRecommendedForToday(limit = 12) {
    return apiClient.get<RecommendedForTodayResponse>(
      `${CATALOG_PREFIX}/recommended-for-today/`,
      { params: { limit } },
    );
  },
  getSong(songId: number) {
    return apiClient.get<CatalogPlaybackSong>(`${CATALOG_PREFIX}/songs/${songId}/`);
  },
  getNextRecommendation(afterSongId?: number) {
    const params =
      afterSongId != null && Number.isFinite(afterSongId)
        ? { after_song_id: afterSongId }
        : undefined;
    return apiClient.get<CatalogPlaybackSong>(`${CATALOG_PREFIX}/songs/next-recommendation/`, {
      params,
    });
  },
  getAlbumTracks(albumId: number, limit = 200) {
    return apiClient.get<CatalogPlaybackSongListResponse>(
      `${CATALOG_PREFIX}/albums/${albumId}/tracks/`,
      { params: { limit } },
    );
  },
  getArtistTracks(artistId: number, limit = 200) {
    return apiClient.get<CatalogPlaybackSongListResponse>(
      `${CATALOG_PREFIX}/artists/${artistId}/tracks/`,
      { params: { limit } },
    );
  },
  getPlaylist(playlistId: number) {
    return apiClient.get<CatalogPlaylistDetail>(`${CATALOG_PREFIX}/playlists/${playlistId}/`);
  },
  getPlaylistTracks(playlistId: number, limit = 500) {
    return apiClient.get<CatalogPlaybackSongListResponse>(
      `${CATALOG_PREFIX}/playlists/${playlistId}/tracks/`,
      { params: { limit } },
    );
  },
};