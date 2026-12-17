import { useEffect, useState } from "react";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import type { CatalogPlaybackSong, CatalogPlaylistDetail } from "@/features/catalog/types";
import { getApiErrorMessage } from "@/lib/api-error";

type State = {
  playlist: CatalogPlaylistDetail | null;
  songs: CatalogPlaybackSong[];
  loading: boolean;
  error: string | null;
};

export function usePlaylistDetail(playlistId: number | null) {
  const [state, setState] = useState<State>({
    playlist: null,
    songs: [],
    loading: playlistId !== null,
    error: null,
  });

  useEffect(() => {
    if (playlistId === null || Number.isNaN(playlistId)) {
      setState({ playlist: null, songs: [], loading: false, error: "Invalid playlist." });
      return;
    }

    let cancelled = false;
    setState((previous) => ({ ...previous, loading: true, error: null }));

    void Promise.all([
      catalogApi.getPlaylist(playlistId),
      catalogApi.getPlaylistTracks(playlistId),
    ])
      .then(([playlistResponse, tracksResponse]) => {
        if (cancelled) {
          return;
        }
        setState({
          playlist: playlistResponse.data,
          songs: tracksResponse.data.results,
          loading: false,
          error: null,
        });
      })
      .catch((error: unknown) => {
        if (cancelled) {
          return;
        }
        setState({
          playlist: null,
          songs: [],
          loading: false,
          error: getApiErrorMessage(error, "Could not load playlist"),
        });
      });

    return () => {
      cancelled = true;
    };
  }, [playlistId]);

  return state;
}