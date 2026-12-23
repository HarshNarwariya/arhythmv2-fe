import { useEffect, useState } from "react";

import { hyakutakeApi } from "@/features/hyakutake/api/hyakutake-api";
import { HYAKUTAKE_HOME_SHELF_LIMIT } from "@/features/hyakutake/constants";
import type { HyakutakeMedia } from "@/features/hyakutake/types";
import { getApiErrorMessage } from "@/lib/api-error";

export function useRecommendedHyakutakeMedia(limit = HYAKUTAKE_HOME_SHELF_LIMIT) {
  const [media, setMedia] = useState<HyakutakeMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await hyakutakeApi.getRecommendedForToday(limit);
        if (!cancelled) {
          setMedia(data.results);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setMedia([]);
          setError(getApiErrorMessage(err, "Could not load recommendations."));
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

  return { media, loading, error };
}