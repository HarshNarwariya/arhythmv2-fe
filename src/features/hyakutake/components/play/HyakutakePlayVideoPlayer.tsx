import { Button, Spinner } from "@heroui/react";
import clsx from "clsx";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  FiMaximize,
  FiPause,
  FiPlay,
  FiSkipBack,
  FiSkipForward,
} from "react-icons/fi";

import { formatPlayerTime } from "@/features/hyakutake/lib/format-player-time";

type HyakutakePlayVideoPlayerProps = {
  src: string;
  poster?: string;
  onEnded?: () => void;
  className?: string;
};

const SKIP_SECONDS = 10;

type VideoElementWithWebkit = HTMLVideoElement & {
  webkitRequestFullscreen?: () => void;
};

export function HyakutakePlayVideoPlayer({
  src,
  poster,
  onEnded,
  className,
}: HyakutakePlayVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [waiting, setWaiting] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const syncTimes = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    setCurrentTime(video.currentTime);
    setDuration(Number.isFinite(video.duration) ? video.duration : 0);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onWaiting = () => setWaiting(true);
    const onCanPlay = () => setWaiting(false);
    const onTimeUpdate = () => syncTimes();
    const onLoadedMetadata = () => syncTimes();
    const onEnd = () => {
      setPlaying(false);
      onEnded?.();
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("ended", onEnd);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("ended", onEnd);
    };
  }, [onEnded, src, syncTimes]);

  useEffect(() => {
    setWaiting(true);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [src]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const skip = (delta: number) => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    const max = Number.isFinite(video.duration) ? video.duration : video.currentTime;
    video.currentTime = Math.min(Math.max(0, video.currentTime + delta), max);
    syncTimes();
  };

  const handleSeek = (value: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(duration) || duration <= 0) {
      return;
    }
    video.currentTime = (value / 100) * duration;
    syncTimes();
  };

  const handleFullscreen = () => {
    const video = videoRef.current as VideoElementWithWebkit | null;
    if (!video) {
      return;
    }
    void (video.requestFullscreen?.() ?? video.webkitRequestFullscreen?.());
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className={clsx(
        "bg-default/90 relative flex aspect-video w-full flex-col overflow-hidden rounded-2xl",
        className,
      )}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full bg-black object-contain"
        playsInline
        poster={poster}
        preload="metadata"
        src={src}
      />
      {waiting ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/35 backdrop-blur-[1px]">
          <Spinner className="text-white" size="lg" />
        </div>
      ) : null}
      <div className="relative z-20 mt-auto bg-gradient-to-t from-black/80 via-black/50 to-transparent px-4 pt-10 pb-4">
        <div className="mb-3 flex items-center gap-2">
          <input
            aria-label="Playback progress"
            className="accent-accent h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25"
            max={100}
            min={0}
            step={0.1}
            type="range"
            value={progress}
            onChange={(event) => handleSeek(Number(event.target.value))}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Button
            isIconOnly
            className="text-white"
            size="sm"
            variant="ghost"
            onPress={togglePlay}
          >
            {playing ? (
              <FiPause aria-hidden className="size-5" />
            ) : (
              <FiPlay aria-hidden className="size-5" />
            )}
          </Button>
          <Button
            className="text-white"
            size="sm"
            variant="ghost"
            onPress={() => skip(-SKIP_SECONDS)}
          >
            <FiSkipBack aria-hidden className="size-4" />
            {SKIP_SECONDS}s
          </Button>
          <Button
            className="text-white"
            size="sm"
            variant="ghost"
            onPress={() => skip(SKIP_SECONDS)}
          >
            {SKIP_SECONDS}s
            <FiSkipForward aria-hidden className="size-4" />
          </Button>
          <span className="text-sm text-white/90 tabular-nums">
            {formatPlayerTime(currentTime)} /{" "}
            {duration > 0 ? formatPlayerTime(duration) : "--:--"}
          </span>
          <Button
            isIconOnly
            className="ml-auto text-white"
            size="sm"
            variant="ghost"
            onPress={handleFullscreen}
          >
            <FiMaximize aria-hidden className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}