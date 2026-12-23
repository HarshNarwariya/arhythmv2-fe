import { useEffect, useState } from "react";

import { hyakutakeApi } from "@/features/hyakutake/api/hyakutake-api";
import type { HyakutakeMediaPlaylistEntry } from "@/features/hyakutake/types";
import { getApiErrorMessage } from "@/lib/api-error";

export function useHyakutakeAlbumPlaylist(albumId: number | undefined) {
  const [playlist, setPlaylist] = useState<HyakutakeMediaPlaylistEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (albumId === undefined || !Number.isFinite(albumId)) {
      setPlaylist([]);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    void hyakutakeApi
      .getAlbumMediaPlaylist(albumId)
      .then((response) => {
        if (!cancelled) {
          setPlaylist(response.data.results);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setPlaylist([]);
          setError(getApiErrorMessage(err, "Could not load album playlist."));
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
  }, [albumId]);

  return { playlist, loading, error };
}