import { useEffect, useState } from "react";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import type { CatalogArtistSummary } from "@/features/catalog/types";
import { getApiErrorMessage } from "@/lib/api-error";

type State = {
  artists: CatalogArtistSummary[];
  loading: boolean;
  error: string | null;
};

export function usePopularArtists(limit = 12) {
  const [state, setState] = useState<State>({
    artists: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    void catalogApi
      .getPopularArtists(limit)
      .then((response) => {
        if (!cancelled) {
          setState({
            artists: response.data.results,
            loading: false,
            error: null,
          });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            artists: [],
            loading: false,
            error: getApiErrorMessage(error, "Could not load artists"),
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [limit]);

  return state;
}