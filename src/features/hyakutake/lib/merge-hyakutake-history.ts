import type {
  HyakutakeContinueWatchingEntry,
  HyakutakeHistoryEntry,
} from "@/features/hyakutake/types";

export function mergeHyakutakeHistoryEntries(
  history: HyakutakeHistoryEntry[],
  continueWatching: HyakutakeContinueWatchingEntry[],
): HyakutakeHistoryEntry[] {
  const byMediaId = new Map<number, HyakutakeHistoryEntry>();

  for (const entry of history) {
    byMediaId.set(entry.mediaId, entry);
  }

  for (const entry of continueWatching) {
    const candidate: HyakutakeHistoryEntry = { ...entry, completed: false };
    const existing = byMediaId.get(entry.mediaId);
    if (
      !existing ||
      new Date(candidate.updatedAt).getTime() > new Date(existing.updatedAt).getTime()
    ) {
      byMediaId.set(entry.mediaId, candidate);
    }
  }

  return [...byMediaId.values()].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}