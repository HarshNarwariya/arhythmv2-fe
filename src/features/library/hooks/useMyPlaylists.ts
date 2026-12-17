import { useEffect, useState } from "react";

import { useLikedSongsStore } from "@/features/liked-songs/liked-songs-store";
import { mapLikedSongsToLibraryPlaylist } from "@/features/liked-songs/map-liked-songs-library";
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
  const libraryRevision = useLikedSongsStore((state) => state.libraryRevision);
  const hydrateLiked = useLikedSongsStore((state) => state.hydrate);
  const shouldFetch = enabled && isAuthenticated;

  useEffect(() => {
    if (shouldFetch) {
      void hydrateLiked();
    }
  }, [hydrateLiked, shouldFetch]);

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
        const likedEntry = mapLikedSongsToLibraryPlaylist(response.data.liked_songs);
        const playlists: LibraryPlaylist[] = [
          likedEntry,
          ...response.data.results.map(mapLibraryPlaylistSummary),
        ];
        setState({
          playlists,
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
  }, [libraryRevision, limit, shouldFetch]);

  return state;
}