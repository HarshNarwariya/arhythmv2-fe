import { useEffect, useState } from "react";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import type { CatalogAlbumSummary } from "@/features/catalog/types";
import { getApiErrorMessage } from "@/lib/api-error";

type State = {
  albums: CatalogAlbumSummary[];
  loading: boolean;
  error: string | null;
};

export function usePopularAlbumsAndSingles(limit = 12) {
  const [state, setState] = useState<State>({
    albums: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    void catalogApi
      .getPopularAlbumsAndSingles(limit)
      .then((response) => {
        if (!cancelled) {
          setState({
            albums: response.data.results,
            loading: false,
            error: null,
          });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            albums: [],
            loading: false,
            error: getApiErrorMessage(error, "Could not load albums"),
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [limit]);

  return state;
}