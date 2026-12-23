import { useEffect, useState } from "react";

import { hyakutakeApi } from "@/features/hyakutake/api/hyakutake-api";
import type { HyakutakeMedia } from "@/features/hyakutake/types";
import { getApiErrorMessage } from "@/lib/api-error";

export function useHyakutakeMedia(mediaId: number) {
  const [media, setMedia] = useState<HyakutakeMedia | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(mediaId)) {
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    void hyakutakeApi
      .getMedia(mediaId)
      .then((response) => {
        if (!cancelled) {
          setMedia(response.data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setMedia(null);
          setError(getApiErrorMessage(err, "Could not load media."));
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
  }, [mediaId]);

  return { media, loading, error };
}