import { useEffect, useState } from "react";

import { libraryApi } from "@/features/library/api/library-api";
import { mapLibraryPlaylistSummary } from "@/features/library/map-library-playlist";
import type { LibraryPlaylist } from "@/features/library/types";
import { getApiErrorMessage } from "@/lib/api-error";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

type State = {
  playlists: LibraryPlaylist[];
  total: number;
  loading: boolean;
  error: string | null;
};

export function useMyPlaylists(limit: number, enabled = true) {
  const isAuthenticated = useIsAuthenticated();
  const shouldFetch = enabled && isAuthenticated;

  const [state, setState] = useState<State>({
    playlists: [],
    total: 0,
    loading: shouldFetch,
    error: null,
  });

  useEffect(() => {
    if (!shouldFetch) {
      setState({ playlists: [], total: 0, loading: false, error: null });
      return;
    }

    setState((previous) => ({ ...previous, loading: true, error: null }));
    let cancelled = false;

    void libraryApi
      .getMyPlaylists(limit)
      .then((response) => {
        if (cancelled) {
          return;
        }
        setState({
          playlists: response.data.results.map(mapLibraryPlaylistSummary),
          total: response.data.total,
          loading: false,
          error: null,
        });
      })
      .catch((error: unknown) => {
        if (cancelled) {
          return;
        }
        setState({
          playlists: [],
          total: 0,
          loading: false,
          error: getApiErrorMessage(error, "Could not load playlists"),
        });
      });

    return () => {
      cancelled = true;
    };
  }, [limit, shouldFetch]);

  return state;
}