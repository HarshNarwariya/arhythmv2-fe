import type { StoreApi } from "zustand";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import type { CatalogPlaybackSong } from "@/features/catalog/types";
import { likedSongsApi } from "@/features/liked-songs/api/liked-songs-api";
import {
  mapPlaybackSongToPlayerTrack,
  mapPlaybackSongsToPlayerTracks,
} from "@/features/player/map-playback-song";
import {
  readPlayerSession,
  sessionFromPlayerState,
  writePlayerSession,
  type PlayerPlaybackPointer,
  type PlayerSessionSource,
} from "@/features/player/player-session";
import type { PlayerStore } from "@/features/player/player-store";
import type { PlayContext, PlayerTrack } from "@/features/player/types";
import { notifyError } from "@/lib/notify";
import { tokenStorage } from "@/lib/storage";

let bound = false;
let hydrating = true;
let generation = 0;
let persistTimer = 0;
let storeApi: StoreApi<PlayerStore> | null = null;

export function cancelPlayerRestore() {
  generation += 1;
  hydrating = false;
}

export function requestPlaybackRestore(autoplay: boolean) {
  const store = storeApi;
  const playback = readPlayerSession()?.playback;
  if (!store || !playback) {
    hydrating = false;
    return;
  }
  if (!tokenStorage.getAccess()) {
    hydrating = false;
    return;
  }
  const token = ++generation;
  hydrating = true;
  void runRestore(store, token, playback, autoplay);
}

export function bindPlayerSession(store: StoreApi<PlayerStore>) {
  if (bound) {
    return;
  }
  bound = true;
  storeApi = store;

  store.subscribe((state, previous) => {
    if (hydrating) {
      return;
    }
    schedulePersist(state, previous);
  });

  const flush = () => {
    if (hydrating || !storeApi) {
      return;
    }
    window.clearTimeout(persistTimer);
    writePlayerSession(sessionFromPlayerState(storeApi.getState()));
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flush();
    }
  });
  window.addEventListener("pagehide", flush);

  if (!readPlayerSession()?.playback) {
    hydrating = false;
    return;
  }
  requestPlaybackRestore(false);
}

async function runRestore(
  store: StoreApi<PlayerStore>,
  token: number,
  playback: PlayerPlaybackPointer,
  autoplay: boolean,
) {
  try {
    const resolved = await resolvePlayback(playback);
    if (token !== generation) {
      return;
    }
    if (!resolved) {
      if (autoplay) {
        notifyError("Could not resume playback.");
      }
      return;
    }
    store.getState().loadQueue(resolved.tracks, resolved.index, resolved.context, {
      positionSeconds: playback.positionSeconds,
      autoplay,
      restored: true,
    });
  } catch {
    if (token === generation && autoplay) {
      notifyError("Could not resume playback.");
    }
  } finally {
    if (token !== generation || !storeApi) {
      return;
    }
    hydrating = false;
    writePlayerSession(sessionFromPlayerState(storeApi.getState()));
  }
}

async function resolvePlayback(playback: PlayerPlaybackPointer): Promise<{
  tracks: PlayerTrack[];
  index: number;
  context: PlayContext;
} | null> {
  try {
    switch (playback.context.type) {
      case "album": {
        const { data } = await catalogApi.getAlbumTracks(playback.context.albumId);
        return queueFromSongs(data.results, playback.songId, playback.context);
      }
      case "artist": {
        const { data } = await catalogApi.getArtistTracks(playback.context.artistId);
        return queueFromSongs(data.results, playback.songId, playback.context);
      }
      case "playlist": {
        const playlistId = Number(playback.context.playlistId);
        if (!Number.isFinite(playlistId)) {
          return fallbackSingle(playback.songId);
        }
        const { data } = await catalogApi.getPlaylistTracks(playlistId);
        return queueFromSongs(data.results, playback.songId, playback.context);
      }
      case "liked_songs": {
        const { data } = await likedSongsApi.getLikedSongsTracks();
        return queueFromSongs(data.results, playback.songId, playback.context);
      }
      case "single":
      case "recommendations":
        return fallbackSingle(playback.songId);
      default:
        return fallbackSingle(playback.songId);
    }
  } catch {
    return fallbackSingle(playback.songId);
  }
}

async function queueFromSongs(
  songs: CatalogPlaybackSong[],
  songId: number,
  context: PlayContext,
) {
  const tracks = mapPlaybackSongsToPlayerTracks(songs);
  const index = tracks.findIndex((track) => track.id === songId);
  if (index === -1) {
    return fallbackSingle(songId);
  }
  return { tracks, index, context };
}

async function fallbackSingle(songId: number) {
  try {
    const { data } = await catalogApi.getSong(songId);
    const track = mapPlaybackSongToPlayerTrack(data);
    if (!track) {
      return null;
    }
    return { tracks: [track], index: 0, context: { type: "single" as const } };
  } catch {
    return null;
  }
}

function schedulePersist(state: PlayerSessionSource, previous: PlayerSessionSource) {
  const track = state.queue[state.queueIndex];
  const previousTrack = previous.queue[previous.queueIndex];
  const immediate =
    state.volume !== previous.volume ||
    state.muted !== previous.muted ||
    state.shuffle !== previous.shuffle ||
    state.recommendationMode !== previous.recommendationMode ||
    state.repeat !== previous.repeat ||
    track?.id !== previousTrack?.id ||
    state.playContext !== previous.playContext ||
    state.queue !== previous.queue ||
    state.isPlaying !== previous.isPlaying;

  window.clearTimeout(persistTimer);
  if (immediate) {
    writePlayerSession(sessionFromPlayerState(state));
    return;
  }
  if (Math.abs(state.positionSeconds - previous.positionSeconds) >= 1) {
    persistTimer = window.setTimeout(() => {
      if (!hydrating && storeApi) {
        writePlayerSession(sessionFromPlayerState(storeApi.getState()));
      }
    }, 1000);
  }
}
