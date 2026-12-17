import { apiClient } from "@/api/client";
import type { MyPlaylistsResponse } from "@/features/library/types";

const CATALOG_PREFIX = "/catalog";

export const libraryApi = {
  getMyPlaylists(limit = 24) {
    return apiClient.get<MyPlaylistsResponse>(`${CATALOG_PREFIX}/me/playlists/`, {
      params: { limit },
    });
  },
};