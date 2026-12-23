import { useShallow } from "zustand/react/shallow";

import { selectCurrentTrack, usePlayerStore } from "@/features/player/player-store";

/** Stable hook matching the previous context API. */
export function usePlayer() {
  const slice = usePlayerStore(
    useShallow((state) => ({
      currentTrack: selectCurrentTrack(state),
      queue: state.queue,
      queueIndex: state.queueIndex,
      isPlaying: state.isPlaying,
      positionSeconds: state.positionSeconds,
      durationSeconds: state.durationSeconds,
      shuffle: state.shuffle,
      recommendationMode: state.recommendationMode,
      repeat: state.repeat,
      volume: state.volume,
      muted: state.muted,
      playContext: state.playContext,
      queuePanelOpen: state.queuePanelOpen,
      fullscreenOpen: state.fullscreenOpen,
      setQueuePanelOpen: state.setQueuePanelOpen,
      toggleQueuePanel: state.toggleQueuePanel,
      setFullscreenOpen: state.setFullscreenOpen,
      toggleFullscreen: state.toggleFullscreen,
      playQueueIndex: state.playQueueIndex,
      togglePlayPause: state.togglePlayPause,
      seek: state.seek,
      next: state.next,
      previous: state.previous,
      setShuffle: state.setShuffle,
      setRecommendationMode: state.setRecommendationMode,
      toggleRecommendationMode: state.toggleRecommendationMode,
      setRepeat: state.setRepeat,
      setVolume: state.setVolume,
      setMuted: state.setMuted,
      playPlaybackSongs: state.playPlaybackSongs,
      playAlbum: state.playAlbum,
      playArtist: state.playArtist,
      playPlaylist: state.playPlaylist,
      playLikedSongs: state.playLikedSongs,
      playSongById: state.playSongById,
    })),
  );

  return slice;
}