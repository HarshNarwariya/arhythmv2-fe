import { create } from "zustand";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import { likedSongsApi } from "@/features/liked-songs/api/liked-songs-api";
import type { CatalogPlaybackSong } from "@/features/catalog/types";
import {
  bindPlayerSession,
  cancelPlayerRestore,
  requestPlaybackRestore,
} from "@/features/player/bind-player-session";
import {
  mapPlaybackSongToPlayerTrack,
  mapPlaybackSongsToPlayerTracks,
} from "@/features/player/map-playback-song";
import { playerAudioRef } from "@/features/player/player-audio-ref";
import {
  previewTrackFromPointer,
  readPlayerSession,
} from "@/features/player/player-session";
import { requirePlaybackAuth } from "@/features/player/require-playback-auth";
import type { PlayContext, PlayerTrack, RepeatMode } from "@/features/player/types";
import { notifyApiError, notifyError } from "@/lib/notify";

function pickShuffleIndex(length: number, currentIndex: number) {
  if (length <= 1) {
    return currentIndex;
  }
  let next = currentIndex;
  while (next === currentIndex) {
    next = Math.floor(Math.random() * length);
  }
  return next;
}

let recommendationFetchInFlight = false;

function queuePanelPatch(queue: PlayerTrack[], queueIndex: number) {
  if (!queue[queueIndex]) {
    return { queuePanelOpen: false as const };
  }
  return {};
}

type PlayerStoreState = {
  queue: PlayerTrack[];
  queueIndex: number;
  isPlaying: boolean;
  positionSeconds: number;
  durationSeconds: number;
  shuffle: boolean;
  recommendationMode: boolean;
  repeat: RepeatMode;
  volume: number;
  muted: boolean;
  playContext: PlayContext | null;
  queuePanelOpen: boolean;
  fullscreenOpen: boolean;
};

export type LoadQueueOptions = {
  positionSeconds?: number;
  autoplay?: boolean;
  /** Internal: session restore must not cancel itself. */
  restored?: boolean;
};

type PlayerStoreActions = {
  setQueuePanelOpen: (open: boolean) => void;
  toggleQueuePanel: () => void;
  setFullscreenOpen: (open: boolean) => void;
  toggleFullscreen: () => void;
  loadQueue: (
    tracks: PlayerTrack[],
    startIndex: number,
    context: PlayContext | null,
    options?: LoadQueueOptions,
  ) => void;
  playPlaybackSongs: (
    songs: CatalogPlaybackSong[],
    options?: { startSongId?: number; context?: PlayContext },
  ) => void;
  playAlbum: (albumId: number, albumTitle: string, startSongId?: number) => Promise<void>;
  playArtist: (artistId: number, artistName: string, startSongId?: number) => Promise<void>;
  playPlaylist: (playlistId: number, playlistTitle: string, startSongId?: number) => Promise<void>;
  playLikedSongs: (startSongId?: number) => Promise<void>;
  playSongById: (songId: number) => Promise<void>;
  togglePlayPause: () => void;
  seek: (seconds: number) => void;
  playIndex: (index: number) => void;
  playQueueIndex: (index: number) => void;
  next: () => void;
  previous: () => void;
  setShuffle: (value: boolean) => void;
  setRecommendationMode: (value: boolean) => void;
  toggleRecommendationMode: () => void;
  playNextRecommendation: () => Promise<void>;
  setRepeat: (mode: RepeatMode) => void;
  setVolume: (value: number) => void;
  setMuted: (value: boolean) => void;
  setPositionSeconds: (seconds: number) => void;
  setDurationSeconds: (seconds: number) => void;
  setIsPlaying: (playing: boolean) => void;
};

export type PlayerStore = PlayerStoreState & PlayerStoreActions;

const savedSession = readPlayerSession();
const savedPlayback = savedSession?.playback ?? null;

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  queue: savedPlayback ? [previewTrackFromPointer(savedPlayback)] : [],
  queueIndex: 0,
  isPlaying: false,
  positionSeconds: savedPlayback?.positionSeconds ?? 0,
  durationSeconds: savedPlayback?.display.durationSeconds ?? 0,
  shuffle: savedSession?.shuffle ?? false,
  recommendationMode: savedSession?.recommendationMode ?? false,
  repeat: savedSession?.repeat ?? "off",
  volume: savedSession?.volume ?? 72,
  muted: savedSession?.muted ?? false,
  playContext: savedPlayback?.context ?? null,
  queuePanelOpen: false,
  fullscreenOpen: false,

  setQueuePanelOpen: (open) => set({ queuePanelOpen: open }),

  setFullscreenOpen: (open) => {
    set({ fullscreenOpen: open });
    if (open) {
      set({ queuePanelOpen: false });
    }
  },

  toggleFullscreen: () => {
    const { queue, queueIndex, fullscreenOpen } = get();
    if (!queue[queueIndex] && !fullscreenOpen) {
      return;
    }
    get().setFullscreenOpen(!fullscreenOpen);
  },

  toggleQueuePanel: () => {
    const { queue, queueIndex, queuePanelOpen } = get();
    if (queuePanelOpen) {
      set({ queuePanelOpen: false });
      return;
    }
    if (!queue[queueIndex]) {
      return;
    }
    set({ queuePanelOpen: true });
  },

  loadQueue: (tracks, startIndex, context, options) => {
    if (!options?.restored) {
      cancelPlayerRestore();
    }
    if (tracks.length === 0) {
      notifyError("No playable tracks found.");
      return;
    }
    const index = Math.max(0, Math.min(startIndex, tracks.length - 1));
    const track = tracks[index];
    set({
      queue: tracks,
      queueIndex: index,
      playContext: context,
      positionSeconds: options?.positionSeconds ?? 0,
      durationSeconds: track?.durationSeconds ?? 0,
      isPlaying: options?.autoplay ?? true,
      ...queuePanelPatch(tracks, index),
    });
  },

  playPlaybackSongs: (songs, options) => {
    if (!requirePlaybackAuth()) {
      return;
    }
    const tracks = mapPlaybackSongsToPlayerTracks(songs);
    const startIndex = options?.startSongId
      ? tracks.findIndex((track) => track.id === options.startSongId)
      : 0;
    get().loadQueue(tracks, startIndex === -1 ? 0 : startIndex, options?.context ?? null);
  },

  playAlbum: async (albumId, albumTitle, startSongId) => {
    if (!requirePlaybackAuth()) {
      return;
    }
    try {
      const { data } = await catalogApi.getAlbumTracks(albumId);
      get().playPlaybackSongs(data.results, {
        startSongId,
        context: { type: "album", albumId, title: albumTitle },
      });
    } catch (error: unknown) {
      notifyApiError(error, "Could not load album");
    }
  },

  playArtist: async (artistId, artistName, startSongId) => {
    if (!requirePlaybackAuth()) {
      return;
    }
    try {
      const { data } = await catalogApi.getArtistTracks(artistId);
      get().playPlaybackSongs(data.results, {
        startSongId,
        context: { type: "artist", artistId, name: artistName },
      });
    } catch (error: unknown) {
      notifyApiError(error, "Could not load artist");
    }
  },

  playPlaylist: async (playlistId, playlistTitle, startSongId) => {
    if (!requirePlaybackAuth()) {
      return;
    }
    try {
      const { data } = await catalogApi.getPlaylistTracks(playlistId);
      get().playPlaybackSongs(data.results, {
        startSongId,
        context: {
          type: "playlist",
          playlistId: String(playlistId),
          title: playlistTitle,
        },
      });
    } catch (error: unknown) {
      notifyApiError(error, "Could not load playlist");
    }
  },

  playLikedSongs: async (startSongId) => {
    if (!requirePlaybackAuth()) {
      return;
    }
    try {
      const { data } = await likedSongsApi.getLikedSongsTracks();
      get().playPlaybackSongs(data.results, {
        startSongId,
        context: { type: "liked_songs" },
      });
    } catch (error: unknown) {
      notifyApiError(error, "Could not load Liked Songs");
    }
  },

  playSongById: async (songId) => {
    if (!requirePlaybackAuth()) {
      return;
    }
    try {
      const { data } = await catalogApi.getSong(songId);
      const track = mapPlaybackSongToPlayerTrack(data);
      if (!track) {
        notifyError("Song file is not available.");
        return;
      }
      get().loadQueue([track], 0, { type: "single" });
    } catch (error: unknown) {
      notifyApiError(error, "Could not play song");
    }
  },

  togglePlayPause: () => {
    const { queue, queueIndex, isPlaying } = get();
    const track = queue[queueIndex];
    if (!track) {
      return;
    }
    if (!isPlaying && !requirePlaybackAuth()) {
      return;
    }
    if (!track.streamUrl) {
      requestPlaybackRestore(true);
      return;
    }
    set({ isPlaying: !isPlaying });
  },

  seek: (seconds) => {
    const next = Math.max(0, seconds);
    set({ positionSeconds: next });
    if (playerAudioRef.current) {
      playerAudioRef.current.currentTime = next;
    }
  },

  playIndex: (index) => {
    const { queue, queueIndex } = get();
    if (index < 0 || index >= queue.length) {
      set({ isPlaying: false, ...queuePanelPatch(queue, index) });
      return;
    }
    const restartingSameTrack = index === queueIndex;
    set({
      queueIndex: index,
      positionSeconds: 0,
      isPlaying: true,
      ...queuePanelPatch(queue, index),
    });
    if (restartingSameTrack) {
      const audio = playerAudioRef.current;
      if (audio) {
        try {
          audio.currentTime = 0;
        } catch {
          // Ignore seek failures on unsupported streams.
        }
        void audio.play().catch(() => {
          set({ isPlaying: false });
          notifyError("Playback failed. Check the audio URL or network.");
        });
      }
    }
  },

  playQueueIndex: (index) => {
    if (!requirePlaybackAuth()) {
      return;
    }
    get().playIndex(index);
  },

  next: () => {
    const { queue, queueIndex, repeat, shuffle, recommendationMode } = get();
    if (queue.length === 0 && !recommendationMode) {
      return;
    }
    if (repeat === "one" && queue.length > 0) {
      set({ positionSeconds: 0, isPlaying: true });
      const audio = playerAudioRef.current;
      if (audio) {
        try {
          audio.currentTime = 0;
        } catch {
          // Ignore seek failures on unsupported streams.
        }
        void audio.play().catch(() => {
          set({ isPlaying: false });
          notifyError("Playback failed. Check the audio URL or network.");
        });
      }
      return;
    }
    if (recommendationMode) {
      void get().playNextRecommendation();
      return;
    }
    if (queue.length === 0) {
      return;
    }
    if (shuffle) {
      get().playIndex(pickShuffleIndex(queue.length, queueIndex));
      return;
    }
    if (queueIndex < queue.length - 1) {
      get().playIndex(queueIndex + 1);
      return;
    }
    if (repeat === "all") {
      get().playIndex(0);
      return;
    }
    set({ isPlaying: false });
  },

  previous: () => {
    const audio = playerAudioRef.current;
    const { queue, queueIndex, repeat, shuffle } = get();
    if (queue.length === 0) {
      return;
    }
    if (audio && audio.currentTime > 3) {
      get().seek(0);
      return;
    }
    if (shuffle) {
      get().playIndex(pickShuffleIndex(queue.length, queueIndex));
      return;
    }
    if (queueIndex > 0) {
      get().playIndex(queueIndex - 1);
      return;
    }
    if (repeat === "all") {
      get().playIndex(queue.length - 1);
    }
  },

  setShuffle: (value) =>
    set(value ? { shuffle: true, recommendationMode: false } : { shuffle: false }),

  setRecommendationMode: (value) => {
    if (value && !requirePlaybackAuth()) {
      return;
    }
    set(value ? { recommendationMode: true, shuffle: false } : { recommendationMode: false });
    if (value) {
      const { queue, queueIndex } = get();
      if (queue[queueIndex]) {
        set({ playContext: { type: "recommendations" } });
        return;
      }
      void get().playNextRecommendation();
    }
  },

  toggleRecommendationMode: () => {
    get().setRecommendationMode(!get().recommendationMode);
  },

  playNextRecommendation: async () => {
    if (recommendationFetchInFlight) {
      return;
    }
    if (!requirePlaybackAuth()) {
      set({ recommendationMode: false });
      return;
    }
    recommendationFetchInFlight = true;
    const afterSongId = get().queue[get().queueIndex]?.id;
    try {
      const { data } = await catalogApi.getNextRecommendation(afterSongId);
      const track = mapPlaybackSongToPlayerTrack(data);
      if (!track) {
        notifyError("Recommendation is not playable.");
        set({ isPlaying: false });
        return;
      }
      get().loadQueue([track], 0, { type: "recommendations" });
    } catch (error: unknown) {
      notifyApiError(error, "Could not load recommendation");
      set({ isPlaying: false });
    } finally {
      recommendationFetchInFlight = false;
    }
  },

  setRepeat: (mode) => set({ repeat: mode }),

  setVolume: (value) => {
    const clamped = Math.max(0, Math.min(100, value));
    if (clamped > 0) {
      set({ volume: clamped, muted: false });
      return;
    }
    set({ volume: clamped });
  },

  setMuted: (value) => set({ muted: value }),

  setPositionSeconds: (seconds) => set({ positionSeconds: seconds }),
  setDurationSeconds: (seconds) => set({ durationSeconds: seconds }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
}));

export function selectCurrentTrack(state: PlayerStoreState): PlayerTrack | null {
  return state.queue[state.queueIndex] ?? null;
}

bindPlayerSession(usePlayerStore);