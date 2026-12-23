import { useEffect, useState } from "react";

import { hyakutakeApi } from "@/features/hyakutake/api/hyakutake-api";
import type { HyakutakeAlbum } from "@/features/hyakutake/types";
import { getApiErrorMessage } from "@/lib/api-error";

export function useHyakutakeAlbum(albumId: number) {
  const [album, setAlbum] = useState<HyakutakeAlbum | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(albumId)) {
      setAlbum(null);
      setLoading(false);
      setError("Invalid album.");
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    void hyakutakeApi
      .getAlbum(albumId)
      .then((response) => {
        if (!cancelled) {
          setAlbum(response.data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setAlbum(null);
          setError(getApiErrorMessage(err, "Album not found."));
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

  return { album, loading, error };
}