import { useEffect, useState } from "react";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import type { CatalogPlaybackSong, CatalogPlaylistDetail } from "@/features/catalog/types";
import { isLikedSongsPlaylistId } from "@/features/liked-songs/constants";
import { likedSongsApi } from "@/features/liked-songs/api/liked-songs-api";
import { getApiErrorMessage } from "@/lib/api-error";

type State = {
  playlist: CatalogPlaylistDetail | null;
  songs: CatalogPlaybackSong[];
  loading: boolean;
  error: string | null;
  isLikedSongs: boolean;
};

export function usePlaylistDetail(routeId: string | undefined) {
  const isLikedSongs = isLikedSongsPlaylistId(routeId);

  const [state, setState] = useState<State>({
    playlist: null,
    songs: [],
    loading: Boolean(routeId),
    error: null,
    isLikedSongs,
  });

  useEffect(() => {
    if (!routeId) {
      setState({
        playlist: null,
        songs: [],
        loading: false,
        error: "Invalid playlist.",
        isLikedSongs: false,
      });
      return;
    }

    if (isLikedSongs) {
      let cancelled = false;
      setState((previous) => ({ ...previous, loading: true, error: null, isLikedSongs: true }));

      void Promise.all([likedSongsApi.getLikedSongsDetail(), likedSongsApi.getLikedSongsTracks()])
        .then(([detailResponse, tracksResponse]) => {
          if (cancelled) {
            return;
          }
          const detail = detailResponse.data;
          setState({
            playlist: {
              id: 0,
              name: detail.name,
              privacy_type: detail.privacy_type,
              owner_name: detail.owner_name,
              thumbnail_300: detail.thumbnail_300,
              song_count: detail.song_count,
              total_duration_seconds: detail.total_duration_seconds,
              created_at: detail.created_at,
              updated_at: detail.updated_at,
            },
            songs: tracksResponse.data.results,
            loading: false,
            error: null,
            isLikedSongs: true,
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
            error: getApiErrorMessage(error, "Could not load Liked Songs"),
            isLikedSongs: true,
          });
        });

      return () => {
        cancelled = true;
      };
    }

    const playlistId = Number(routeId);
    if (Number.isNaN(playlistId)) {
      setState({
        playlist: null,
        songs: [],
        loading: false,
        error: "Invalid playlist.",
        isLikedSongs: false,
      });
      return;
    }

    let cancelled = false;
    setState((previous) => ({ ...previous, loading: true, error: null, isLikedSongs: false }));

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
          isLikedSongs: false,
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
          isLikedSongs: false,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [isLikedSongs, routeId]);

  return state;
}