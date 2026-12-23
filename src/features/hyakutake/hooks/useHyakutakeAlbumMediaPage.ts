import { useEffect, useState } from "react";

import { hyakutakeApi } from "@/features/hyakutake/api/hyakutake-api";
import { HYAKUTAKE_ALBUM_MEDIA_PAGE_SIZE } from "@/features/hyakutake/constants";
import type { HyakutakeAlbumMediaFilter, HyakutakeMedia } from "@/features/hyakutake/types";
import { getApiErrorMessage } from "@/lib/api-error";

export function useHyakutakeAlbumMediaPage(
  albumId: number,
  page: number,
  pageSize = HYAKUTAKE_ALBUM_MEDIA_PAGE_SIZE,
  mediaType: HyakutakeAlbumMediaFilter = "all",
) {
  const [media, setMedia] = useState<HyakutakeMedia[]>([]);
  const [count, setCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [resolvedPage, setResolvedPage] = useState(page);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(albumId)) {
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    void hyakutakeApi
      .getAlbumMedia(albumId, page, pageSize, mediaType)
      .then((response) => {
        if (cancelled) {
          return;
        }
        const { data } = response;
        setMedia(data.results);
        setCount(data.count);
        setTotalPages(data.total_pages);
        setResolvedPage(data.page);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setMedia([]);
          setCount(0);
          setTotalPages(1);
          setError(getApiErrorMessage(err, "Could not load album media."));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [albumId, mediaType, page, pageSize]);

  return {
    media,
    count,
    totalPages,
    page: resolvedPage,
    pageSize,
    loading,
    error,
  };
}