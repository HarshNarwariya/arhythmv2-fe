import { useEffect, useState } from "react";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import type { CatalogArtistSummary, CatalogPlaybackSong } from "@/features/catalog/types";

type State = {
  song: CatalogPlaybackSong | null;
  primaryArtist: CatalogArtistSummary | null;
  loading: boolean;
};

export function useNowPlayingDetails(songId: number | null | undefined) {
  const [state, setState] = useState<State>({
    song: null,
    primaryArtist: null,
    loading: false,
  });

  useEffect(() => {
    if (!songId) {
      setState({ song: null, primaryArtist: null, loading: false });
      return;
    }

    let cancelled = false;
    setState((previous) => ({ ...previous, loading: true }));

    void catalogApi
      .getSong(songId)
      .then(async (songResponse) => {
        if (cancelled) {
          return;
        }
        const song = songResponse.data;
        const artistId = song.artist_ids[0];
        if (!artistId) {
          setState({ song, primaryArtist: null, loading: false });
          return;
        }
        try {
          const artistResponse = await catalogApi.getArtist(artistId);
          if (cancelled) {
            return;
          }
          setState({ song, primaryArtist: artistResponse.data, loading: false });
        } catch {
          if (!cancelled) {
            setState({ song, primaryArtist: null, loading: false });
          }
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState({ song: null, primaryArtist: null, loading: false });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [songId]);

  return state;
}