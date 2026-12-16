import { apiClient } from "@/api/client";
import type {
  PopularAlbumsAndSinglesResponse,
  PopularArtistsResponse,
  RecommendedForTodayResponse,
} from "@/features/catalog/types";

const CATALOG_PREFIX = "/catalog";

export const catalogApi = {
  getPopularAlbumsAndSingles(limit = 12) {
    return apiClient.get<PopularAlbumsAndSinglesResponse>(
      `${CATALOG_PREFIX}/popular-albums-and-singles/`,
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
};