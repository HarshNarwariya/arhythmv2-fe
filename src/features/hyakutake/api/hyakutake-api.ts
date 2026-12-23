import { apiClient } from "@/api/client";
import { HYAKUTAKE_RECENT_ALBUMS_LIMIT } from "@/features/hyakutake/constants";
import type { HyakutakeAlbumListResponse } from "@/features/hyakutake/types";

const HYAKUTAKE_PREFIX = "/hyakutake";

export const hyakutakeApi = {
  getRecentAlbums(limit = HYAKUTAKE_RECENT_ALBUMS_LIMIT) {
    return apiClient.get<HyakutakeAlbumListResponse>(`${HYAKUTAKE_PREFIX}/albums/recent/`, {
      params: { limit },
    });
  },
};