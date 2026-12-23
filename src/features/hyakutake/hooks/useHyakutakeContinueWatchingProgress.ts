import { useCallback, useRef } from "react";

import { buildContinueWatchingEntry } from "@/features/hyakutake/lib/hyakutake-continue-watching";
import { useHyakutakeContinueWatchingStore } from "@/features/hyakutake/store/hyakutake-continue-watching-store";
import { useHyakutakeHistoryStore } from "@/features/hyakutake/store/hyakutake-history-store";
import type { HyakutakeMedia } from "@/features/hyakutake/types";

const SAVE_INTERVAL_MS = 4000;

export function useHyakutakeContinueWatchingProgress(media: HyakutakeMedia | null) {
  const upsertEntry = useHyakutakeContinueWatchingStore((state) => state.upsertEntry);
  const removeEntry = useHyakutakeContinueWatchingStore((state) => state.removeEntry);
  const recordHistoryProgress = useHyakutakeHistoryStore((state) => state.recordProgress);
  const lastPersistRef = useRef(0);

  const persistProgress = useCallback(
    (currentTimeSeconds: number, durationSeconds: number) => {
      if (!media) {
        return;
      }
      if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
        return;
      }
      upsertEntry(buildContinueWatchingEntry(media, currentTimeSeconds, durationSeconds));
      recordHistoryProgress(media, currentTimeSeconds, durationSeconds);
    },
    [media, recordHistoryProgress, upsertEntry],
  );

  const reportProgress = useCallback(
    (currentTimeSeconds: number, durationSeconds: number) => {
      const now = Date.now();
      if (now - lastPersistRef.current < SAVE_INTERVAL_MS) {
        return;
      }
      lastPersistRef.current = now;
      persistProgress(currentTimeSeconds, durationSeconds);
    },
    [persistProgress],
  );

  const flushProgress = useCallback(
    (currentTimeSeconds: number, durationSeconds: number) => {
      lastPersistRef.current = Date.now();
      persistProgress(currentTimeSeconds, durationSeconds);
    },
    [persistProgress],
  );

  const clearProgress = useCallback(() => {
    if (!media) {
      return;
    }
    removeEntry(media.id);
  }, [media, removeEntry]);

  return {
    reportProgress,
    flushProgress,
    clearProgress,
  };
}