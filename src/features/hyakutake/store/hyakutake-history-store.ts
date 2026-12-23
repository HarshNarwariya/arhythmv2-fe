import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  buildHistoryEntry,
  hyakutakeIsResumableMediaType,
} from "@/features/hyakutake/lib/hyakutake-history";
import type { HyakutakeHistoryEntry } from "@/features/hyakutake/types";
import type { HyakutakeMedia } from "@/features/hyakutake/types";

const HYAKUTAKE_HISTORY_MAX_ENTRIES = 250;

type HyakutakeHistoryState = {
  byMediaId: Record<number, HyakutakeHistoryEntry>;
  recordProgress: (
    media: HyakutakeMedia,
    currentTimeSeconds: number,
    durationSeconds: number,
  ) => void;
  recordVisit: (media: HyakutakeMedia) => void;
  removeEntry: (mediaId: number) => void;
  clearAll: () => void;
  listEntries: () => HyakutakeHistoryEntry[];
};

function trimHistory(entries: Record<number, HyakutakeHistoryEntry>) {
  const list = Object.values(entries);
  if (list.length <= HYAKUTAKE_HISTORY_MAX_ENTRIES) {
    return entries;
  }
  const keep = list
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, HYAKUTAKE_HISTORY_MAX_ENTRIES);
  return Object.fromEntries(keep.map((entry) => [entry.mediaId, entry]));
}

export const useHyakutakeHistoryStore = create<HyakutakeHistoryState>()(
  persist(
    (set, get) => ({
      byMediaId: {},
      recordProgress: (media, currentTimeSeconds, durationSeconds) => {
        const entry = buildHistoryEntry(media, currentTimeSeconds, durationSeconds);
        set((state) => ({
          byMediaId: trimHistory({
            ...state.byMediaId,
            [entry.mediaId]: entry,
          }),
        }));
      },
      recordVisit: (media) => {
        const existing = get().byMediaId[media.id];
        const now = new Date().toISOString();
        if (existing) {
          set((state) => ({
            byMediaId: {
              ...state.byMediaId,
              [media.id]: { ...existing, updatedAt: now },
            },
          }));
          return;
        }
        const durationSeconds = media.duration_seconds ?? 0;
        const completed = !hyakutakeIsResumableMediaType(media.media_type);
        const entry = buildHistoryEntry(media, 0, durationSeconds, completed);
        set((state) => ({
          byMediaId: trimHistory({
            ...state.byMediaId,
            [entry.mediaId]: entry,
          }),
        }));
      },
      removeEntry: (mediaId) => {
        set((state) => {
          const { [mediaId]: _removed, ...rest } = state.byMediaId;
          return { byMediaId: rest };
        });
      },
      clearAll: () => set({ byMediaId: {} }),
      listEntries: () =>
        Object.values(get().byMediaId).sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        ),
    }),
    { name: "hyakutake-playback-history" },
  ),
);