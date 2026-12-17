import { apiClient } from "@/api/client";
import type { CatalogPlaybackSongListResponse, CatalogPlaylistDetail } from "@/features/catalog/types";

const CATALOG_PREFIX = "/catalog";

export type LikedSongsSummary = {
  name: string;
  thumbnail_300: string;
  song_count: number;
  total_duration_seconds: number | null;
  updated_at: string;
  owner_name: string;
  privacy_type: string;
};

export type LikedSongIdsResponse = {
  song_ids: number[];
};

export const likedSongsApi = {
  getLikedSongsDetail() {
    return apiClient.get<CatalogPlaylistDetail & { id: string }>(`${CATALOG_PREFIX}/me/liked-songs/`);
  },
  getLikedSongsTracks(limit = 500) {
    return apiClient.get<CatalogPlaybackSongListResponse>(
      `${CATALOG_PREFIX}/me/liked-songs/tracks/`,
      { params: { limit } },
    );
  },
  getLikedSongIds() {
    return apiClient.get<LikedSongIdsResponse>(`${CATALOG_PREFIX}/me/liked-songs/ids/`);
  },
  likeSong(songId: number) {
    return apiClient.post<{ liked: boolean; song_id: number }>(
      `${CATALOG_PREFIX}/me/liked-songs/add/`,
      { song_id: songId },
    );
  },
  unlikeSong(songId: number) {
    return apiClient.delete<{ liked: boolean; song_id: number }>(
      `${CATALOG_PREFIX}/me/liked-songs/${songId}/`,
    );
  },
};

export type { LikedSongsSummary as LikedSongsLibrarySummary };