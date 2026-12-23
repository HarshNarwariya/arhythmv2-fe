import { apiClient } from "@/api/client";
import {
  HYAKUTAKE_ALBUM_MEDIA_PAGE_SIZE,
  HYAKUTAKE_ALL_ALBUMS_PAGE_SIZE,
  HYAKUTAKE_HOME_SHELF_LIMIT,
} from "@/features/hyakutake/constants";
import type {
  HyakutakeAlbum,
  HyakutakeAlbumListResponse,
  HyakutakeAlbumMediaFilter,
  HyakutakeMediaListResponse,
  HyakutakeMedia,
  HyakutakeMediaPlaylistResponse,
  HyakutakePaginatedAlbumResponse,
  HyakutakePaginatedMediaResponse,
  HyakutakeSearchResponse,
} from "@/features/hyakutake/types";

const HYAKUTAKE_PREFIX = "/hyakutake";

const HYAKUTAKE_HEADER_SEARCH_LIMIT = 8;

export const hyakutakeApi = {
  search(params: { q: string; limit?: number }) {
    return apiClient.get<HyakutakeSearchResponse>(`${HYAKUTAKE_PREFIX}/search/`, {
      params: { limit: params.limit ?? HYAKUTAKE_HEADER_SEARCH_LIMIT, q: params.q },
    });
  },
  listAlbums(page = 1, pageSize = HYAKUTAKE_ALL_ALBUMS_PAGE_SIZE) {
    return apiClient.get<HyakutakePaginatedAlbumResponse>(`${HYAKUTAKE_PREFIX}/albums/`, {
      params: { page, page_size: pageSize },
    });
  },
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
  getAlbum(albumId: number) {
    return apiClient.get<HyakutakeAlbum>(`${HYAKUTAKE_PREFIX}/albums/${albumId}/`);
  },
  getMedia(mediaId: number) {
    return apiClient.get<HyakutakeMedia>(`${HYAKUTAKE_PREFIX}/media/${mediaId}/`);
  },
  getAlbumMediaPlaylist(albumId: number) {
    return apiClient.get<HyakutakeMediaPlaylistResponse>(
      `${HYAKUTAKE_PREFIX}/albums/${albumId}/media/playlist/`,
    );
  },
  getAlbumMedia(
    albumId: number,
    page = 1,
    pageSize = HYAKUTAKE_ALBUM_MEDIA_PAGE_SIZE,
    mediaType: HyakutakeAlbumMediaFilter = "all",
  ) {
    const params: Record<string, string | number> = { page, page_size: pageSize };
    if (mediaType !== "all") {
      params.media_type = mediaType;
    }
    return apiClient.get<HyakutakePaginatedMediaResponse>(
      `${HYAKUTAKE_PREFIX}/albums/${albumId}/media/`,
      { params },
    );
  },
};