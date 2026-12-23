import { Spinner } from "@heroui/react";
import clsx from "clsx";
import {
  MediaControlBar,
  MediaController,
  MediaFullscreenButton,
  MediaPlayButton,
  MediaSeekBackwardButton,
  MediaSeekForwardButton,
  MediaTimeDisplay,
  MediaTimeRange,
} from "media-chrome/react";
import { useCallback, useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";

import { HyakutakePlayResumePrompt } from "@/features/hyakutake/components/play/HyakutakePlayResumePrompt";
import { useHyakutakePlayerResume } from "@/features/hyakutake/hooks/useHyakutakePlayerResume";

type HyakutakePlayVideoPlayerProps = {
  src: string;
  poster?: string;
  onEnded?: () => void;
  className?: string;
  savedResumeSeconds?: number;
  autoResumeSeconds?: number;
  onProgress?: (currentTimeSeconds: number, durationSeconds: number) => void;
  onProgressFlush?: (currentTimeSeconds: number, durationSeconds: number) => void;
  onStartOver?: () => void;
};

export function HyakutakePlayVideoPlayer({
  src,
  poster,
  onEnded,
  className,
  savedResumeSeconds = 0,
  autoResumeSeconds,
  onProgress,
  onProgressFlush,
  onStartOver,
}: HyakutakePlayVideoPlayerProps) {
  const mediaRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const durationRef = useRef(0);

  const {
    showResumePrompt,
    pendingResumeSeconds,
    evaluateResumeOnReady,
    handleResume,
    handleStartOver,
    dismissResumePrompt,
  } = useHyakutakePlayerResume({
    src,
    savedResumeSeconds,
    autoResumeSeconds,
    onStartOver,
  });

  const seekToSeconds = useCallback((seconds: number) => {
    const media = mediaRef.current;
    if (!media) {
      return;
    }
    media.currentTime = seconds;
  }, []);

  const play = useCallback(() => {
    setPlaying(true);
    void mediaRef.current?.play();
  }, []);

  const syncProgress = useCallback(() => {
    const media = mediaRef.current;
    if (!media) {
      return;
    }
    const duration = Number.isFinite(media.duration) ? media.duration : 0;
    durationRef.current = duration;
    onProgress?.(media.currentTime, duration);
  }, [onProgress]);

  useEffect(() => {
    setWaiting(true);
    setPlaying(false);
    durationRef.current = 0;
  }, [src]);

  return (
    <div
      className={clsx("bg-black relative w-full overflow-hidden rounded-2xl", className)}
      style={{ aspectRatio: "16 / 9" }}
    >
      <MediaController
        className="hyakutake-media-controller size-full bg-black"
        style={{ width: "100%", height: "100%" }}
      >
        <ReactPlayer
          ref={mediaRef}
          slot="media"
          controls={false}
          height="100%"
          playsInline
          playing={playing}
          poster={poster}
          preload="metadata"
          src={src}
          width="100%"
          onDurationChange={() => {
            const duration = mediaRef.current?.duration ?? 0;
            durationRef.current = duration;
            setWaiting(false);
            evaluateResumeOnReady(duration, seekToSeconds, play);
          }}
          onEnded={() => {
            setPlaying(false);
            onProgressFlush?.(durationRef.current, durationRef.current);
            onEnded?.();
          }}
          onPause={() => {
            setPlaying(false);
            const media = mediaRef.current;
            if (media) {
              onProgressFlush?.(media.currentTime, media.duration);
            }
          }}
          onPlay={() => setPlaying(true)}
          onPlaying={() => setWaiting(false)}
          onTimeUpdate={() => syncProgress()}
          onWaiting={() => setWaiting(true)}
        />
        {waiting ? (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/35">
            <Spinner className="text-white" size="lg" />
          </div>
        ) : null}
        {showResumePrompt ? (
          <div className="pointer-events-auto absolute inset-x-0 bottom-16 z-20 px-3 sm:bottom-20 sm:px-4">
            <HyakutakePlayResumePrompt
              resumeAtSeconds={pendingResumeSeconds}
              onDismiss={dismissResumePrompt}
              onResume={() => handleResume(seekToSeconds, play)}
              onStartOver={() => handleStartOver(seekToSeconds, play)}
            />
          </div>
        ) : null}
        <MediaControlBar className="hyakutake-media-control-bar">
          <MediaPlayButton />
          <MediaSeekBackwardButton seekOffset={10} />
          <MediaSeekForwardButton seekOffset={10} />
          <MediaTimeRange />
          <MediaTimeDisplay showDuration />
          <MediaFullscreenButton />
        </MediaControlBar>
      </MediaController>
    </div>
  );
}