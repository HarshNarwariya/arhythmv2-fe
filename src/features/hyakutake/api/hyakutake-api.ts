import { apiClient } from "@/api/client";
import { HYAKUTAKE_HOME_SHELF_LIMIT } from "@/features/hyakutake/constants";
import type {
  HyakutakeAlbumListResponse,
  HyakutakeMediaListResponse,
} from "@/features/hyakutake/types";

const HYAKUTAKE_PREFIX = "/hyakutake";

export const hyakutakeApi = {
  getRecentAlbums(limit = HYAKUTAKE_HOME_SHELF_LIMIT) {
    return apiClient.get<HyakutakeAlbumListResponse>(`${HYAKUTAKE_PREFIX}/albums/recent/`, {
      params: { limit },
    });
  },
  getRecommendedForToday(limit = HYAKUTAKE_HOME_SHELF_LIMIT) {
    return apiClient.get<HyakutakeMediaListResponse>(
      `${HYAKUTAKE_PREFIX}/media/recommended-for-today/`,
      { params: { limit } },
    );
  },
};