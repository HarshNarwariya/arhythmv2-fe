import { useCallback, useEffect, useRef, useState } from "react";

import { hyakutakeShouldOfferResume } from "@/features/hyakutake/lib/hyakutake-continue-watching";

type UseHyakutakePlayerResumeOptions = {
  src: string;
  savedResumeSeconds?: number;
  autoResumeSeconds?: number;
  onStartOver?: () => void;
};

export function useHyakutakePlayerResume({
  src,
  savedResumeSeconds = 0,
  autoResumeSeconds,
  onStartOver,
}: UseHyakutakePlayerResumeOptions) {
  const autoResumeHandledRef = useRef(false);
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [pendingResumeSeconds, setPendingResumeSeconds] = useState(0);

  useEffect(() => {
    autoResumeHandledRef.current = false;
    setShowResumePrompt(false);
    setPendingResumeSeconds(0);
  }, [src]);

  const evaluateResumeOnReady = useCallback(
    (durationSeconds: number, seekTo: (seconds: number) => void, play: () => void) => {
      if (autoResumeHandledRef.current || durationSeconds <= 0) {
        return;
      }
      if (
        autoResumeSeconds !== undefined &&
        hyakutakeShouldOfferResume(autoResumeSeconds, durationSeconds)
      ) {
        autoResumeHandledRef.current = true;
        seekTo(autoResumeSeconds);
        setShowResumePrompt(false);
        play();
        return;
      }
      if (hyakutakeShouldOfferResume(savedResumeSeconds, durationSeconds)) {
        autoResumeHandledRef.current = true;
        setPendingResumeSeconds(savedResumeSeconds);
        setShowResumePrompt(true);
      }
    },
    [autoResumeSeconds, savedResumeSeconds],
  );

  const handleResume = useCallback(
    (seekTo: (seconds: number) => void, play: () => void) => {
      seekTo(pendingResumeSeconds);
      setShowResumePrompt(false);
      play();
    },
    [pendingResumeSeconds],
  );

  const handleStartOver = useCallback((seekTo: (seconds: number) => void, play: () => void) => {
    seekTo(0);
    setShowResumePrompt(false);
    onStartOver?.();
    play();
  }, [onStartOver]);

  const dismissResumePrompt = useCallback(() => {
    setShowResumePrompt(false);
  }, []);

  return {
    showResumePrompt,
    pendingResumeSeconds,
    evaluateResumeOnReady,
    handleResume,
    handleStartOver,
    dismissResumePrompt,
  };
}