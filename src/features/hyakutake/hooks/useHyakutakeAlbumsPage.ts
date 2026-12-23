import { useEffect, useState } from "react";

import { hyakutakeApi } from "@/features/hyakutake/api/hyakutake-api";
import { HYAKUTAKE_ALL_ALBUMS_PAGE_SIZE } from "@/features/hyakutake/constants";
import type { HyakutakeAlbum } from "@/features/hyakutake/types";
import { getApiErrorMessage } from "@/lib/api-error";

export function useHyakutakeAlbumsPage(
  page: number,
  pageSize = HYAKUTAKE_ALL_ALBUMS_PAGE_SIZE,
) {
  const [albums, setAlbums] = useState<HyakutakeAlbum[]>([]);
  const [count, setCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [resolvedPage, setResolvedPage] = useState(page);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    void hyakutakeApi
      .listAlbums(page, pageSize)
      .then((response) => {
        if (cancelled) {
          return;
        }
        const { data } = response;
        setAlbums(data.results);
        setCount(data.count);
        setTotalPages(data.total_pages);
        setResolvedPage(data.page);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setAlbums([]);
          setCount(0);
          setTotalPages(1);
          setError(getApiErrorMessage(err, "Could not load albums."));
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
  }, [page, pageSize]);

  return {
    albums,
    count,
    totalPages,
    page: resolvedPage,
    pageSize,
    loading,
    error,
  };
}