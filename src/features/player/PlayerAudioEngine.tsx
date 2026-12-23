import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { playerAudioRef } from "@/features/player/player-audio-ref";
import {
  bindPlayerNavigation,
  unbindPlayerNavigation,
} from "@/features/player/player-navigation";
import { selectCurrentTrack, usePlayerStore } from "@/features/player/player-store";
import { notifyError } from "@/lib/notify";

/** Single global audio element; mount once above routes. */
export function PlayerAudioEngine() {
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = usePlayerStore(selectCurrentTrack);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const resumeAtRef = useRef<number | null>(null);
  const volume = usePlayerStore((state) => state.volume);
  const muted = usePlayerStore((state) => state.muted);
  const next = usePlayerStore((state) => state.next);
  const setPositionSeconds = usePlayerStore((state) => state.setPositionSeconds);
  const setDurationSeconds = usePlayerStore((state) => state.setDurationSeconds);
  const setIsPlaying = usePlayerStore((state) => state.setIsPlaying);

  useEffect(() => {
    bindPlayerNavigation(navigate);
    return () => unbindPlayerNavigation(navigate);
  }, [navigate]);

  useEffect(() => {
    playerAudioRef.current = audioRef.current;
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
      if (playerAudioRef.current === audio) {
        playerAudioRef.current = null;
      }
      usePlayerStore.setState({
        isPlaying: false,
        fullscreenOpen: false,
        queuePanelOpen: false,
      });
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.streamUrl) {
      return;
    }
    const position = usePlayerStore.getState().positionSeconds;
    resumeAtRef.current = position > 0.25 ? position : null;
    audio.src = currentTrack.streamUrl;
    audio.load();
  }, [currentTrack?.id, currentTrack?.streamUrl]);

  useEffect(() => {
    if (!currentTrack) {
      return;
    }
    document.title = `${currentTrack.title} · ARhythm`;
  }, [currentTrack]);

  useEffect(() => {
    if (!currentTrack) {
      usePlayerStore.setState({ queuePanelOpen: false });
    }
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.streamUrl) {
      audio?.pause();
      return;
    }
    if (isPlaying) {
      void audio.play().catch(() => {
        setIsPlaying(false);
        notifyError("Playback failed. Check the audio URL or network.");
      });
    } else {
      audio.pause();
    }
  }, [currentTrack?.id, currentTrack?.streamUrl, isPlaying, setIsPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    audio.volume = muted ? 0 : volume / 100;
  }, [muted, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const onTimeUpdate = () => {
      if (resumeAtRef.current != null) {
        return;
      }
      setPositionSeconds(audio.currentTime);
    };
    const onLoadedMetadata = () => {
      const resumeAt = resumeAtRef.current;
      if (
        resumeAt != null &&
        Number.isFinite(audio.duration) &&
        resumeAt < audio.duration - 0.25
      ) {
        audio.currentTime = resumeAt;
        setPositionSeconds(resumeAt);
      }
      resumeAtRef.current = null;
      setDurationSeconds(audio.duration || 0);
    };
    const onEnded = () => next();

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [next, setDurationSeconds, setPositionSeconds]);

  useEffect(() => {
    if (currentTrack?.durationSeconds) {
      setDurationSeconds(currentTrack.durationSeconds);
    }
  }, [currentTrack, setDurationSeconds]);

  return <audio ref={audioRef} className="hidden" preload="metadata" />;
}