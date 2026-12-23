import { useMemo } from "react";

import { mergeHyakutakeHistoryEntries } from "@/features/hyakutake/lib/merge-hyakutake-history";
import { useHyakutakeContinueWatchingStore } from "@/features/hyakutake/store/hyakutake-continue-watching-store";
import { useHyakutakeHistoryStore } from "@/features/hyakutake/store/hyakutake-history-store";

export function useHyakutakeMergedHistory() {
  const historyByMediaId = useHyakutakeHistoryStore((state) => state.byMediaId);
  const continueByMediaId = useHyakutakeContinueWatchingStore((state) => state.byMediaId);

  return useMemo(() => {
    const history = Object.values(historyByMediaId);
    const continueWatching = Object.values(continueByMediaId);
    return mergeHyakutakeHistoryEntries(history, continueWatching);
  }, [continueByMediaId, historyByMediaId]);
}