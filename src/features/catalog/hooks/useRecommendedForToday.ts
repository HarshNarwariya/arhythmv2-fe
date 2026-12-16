import { useEffect, useState } from "react";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import type { CatalogRecommendedSong } from "@/features/catalog/types";
import { getApiErrorMessage } from "@/lib/api-error";

type State = {
  songs: CatalogRecommendedSong[];
  loading: boolean;
  error: string | null;
};

export function useRecommendedForToday(limit = 12) {
  const [state, setState] = useState<State>({
    songs: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    void catalogApi
      .getRecommendedForToday(limit)
      .then((response) => {
        if (!cancelled) {
          setState({
            songs: response.data.results,
            loading: false,
            error: null,
          });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            songs: [],
            loading: false,
            error: getApiErrorMessage(error, "Could not load recommendations"),
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [limit]);

  return state;
}