import { useEffect, useState } from "react";

import { hyakutakeApi } from "@/features/hyakutake/api/hyakutake-api";
import { HYAKUTAKE_RECENT_ALBUMS_LIMIT } from "@/features/hyakutake/constants";
import type { HyakutakeAlbum } from "@/features/hyakutake/types";
import { getApiErrorMessage } from "@/lib/api-error";

export function useRecentHyakutakeAlbums(limit = HYAKUTAKE_RECENT_ALBUMS_LIMIT) {
  const [albums, setAlbums] = useState<HyakutakeAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await hyakutakeApi.getRecentAlbums(limit);
        if (!cancelled) {
          setAlbums(data.results);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setAlbums([]);
          setError(getApiErrorMessage(err, "Could not load albums."));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return { albums, loading, error };
}