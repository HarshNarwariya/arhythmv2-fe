import clsx from "clsx";
import { useCallback, useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";

import { HyakutakePlayResumePrompt } from "@/features/hyakutake/components/play/HyakutakePlayResumePrompt";
import { useHyakutakePlayerResume } from "@/features/hyakutake/hooks/useHyakutakePlayerResume";

type HyakutakePlayAudioPlayerProps = {
  src: string;
  posterUrl?: string;
  savedResumeSeconds?: number;
  autoResumeSeconds?: number;
  onEnded?: () => void;
  onProgress?: (currentTimeSeconds: number, durationSeconds: number) => void;
  onProgressFlush?: (currentTimeSeconds: number, durationSeconds: number) => void;
  onStartOver?: () => void;
};

export function HyakutakePlayAudioPlayer({
  src,
  posterUrl,
  savedResumeSeconds = 0,
  autoResumeSeconds,
  onEnded,
  onProgress,
  onProgressFlush,
  onStartOver,
}: HyakutakePlayAudioPlayerProps) {
  const mediaRef = useRef<HTMLVideoElement>(null);
  const durationRef = useRef(0);
  const [playing, setPlaying] = useState(false);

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
    if (media) {
      media.currentTime = seconds;
    }
  }, []);

  const play = useCallback(() => {
    setPlaying(true);
    void mediaRef.current?.play();
  }, []);

  useEffect(() => {
    setPlaying(false);
    durationRef.current = 0;
  }, [src]);

  return (
    <div className="bg-default/90 relative flex aspect-video w-full flex-col justify-end gap-4 overflow-hidden rounded-2xl px-4 py-6 sm:px-8">
      {posterUrl ? (
        <img
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-md"
          src={posterUrl}
        />
      ) : null}
      <div className="relative z-10 mx-auto w-full max-w-2xl">
        {showResumePrompt ? (
          <HyakutakePlayResumePrompt
            resumeAtSeconds={pendingResumeSeconds}
            onDismiss={dismissResumePrompt}
            onResume={() => handleResume(seekToSeconds, play)}
            onStartOver={() => handleStartOver(seekToSeconds, play)}
          />
        ) : null}
        <div
          className={clsx(
            "overflow-hidden rounded-xl bg-black/40 p-2 ring-1 ring-white/10",
            "[&_video]:!h-14 [&_video]:!w-full",
          )}
        >
          <ReactPlayer
            ref={mediaRef}
            controls
            height="56px"
            playing={playing}
            preload="metadata"
            src={src}
            width="100%"
            onDurationChange={() => {
              const duration = mediaRef.current?.duration ?? 0;
              durationRef.current = duration;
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
            onTimeUpdate={() => {
              const media = mediaRef.current;
              if (media) {
                onProgress?.(media.currentTime, media.duration);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}