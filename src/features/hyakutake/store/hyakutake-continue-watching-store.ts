import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  hyakutakeIsPlaybackComplete,
  hyakutakeShouldOfferResume,
} from "@/features/hyakutake/lib/hyakutake-continue-watching";
import type { HyakutakeContinueWatchingEntry } from "@/features/hyakutake/types";

export type { HyakutakeContinueWatchingEntry };

type HyakutakeContinueWatchingState = {
  byMediaId: Record<number, HyakutakeContinueWatchingEntry>;
  upsertEntry: (entry: HyakutakeContinueWatchingEntry) => void;
  removeEntry: (mediaId: number) => void;
  getEntry: (mediaId: number) => HyakutakeContinueWatchingEntry | undefined;
  listEntries: (limit?: number) => HyakutakeContinueWatchingEntry[];
  clearAll: () => void;
};

export const useHyakutakeContinueWatchingStore = create<HyakutakeContinueWatchingState>()(
  persist(
    (set, get) => ({
      byMediaId: {},
      upsertEntry: (entry) => {
        if (
          !hyakutakeShouldOfferResume(entry.currentTimeSeconds, entry.durationSeconds) &&
          !hyakutakeIsPlaybackComplete(entry.currentTimeSeconds, entry.durationSeconds)
        ) {
          return;
        }
        if (hyakutakeIsPlaybackComplete(entry.currentTimeSeconds, entry.durationSeconds)) {
          set((state) => {
            const { [entry.mediaId]: _removed, ...rest } = state.byMediaId;
            return { byMediaId: rest };
          });
          return;
        }
        set((state) => ({
          byMediaId: { ...state.byMediaId, [entry.mediaId]: entry },
        }));
      },
      removeEntry: (mediaId) => {
        set((state) => {
          const { [mediaId]: _removed, ...rest } = state.byMediaId;
          return { byMediaId: rest };
        });
      },
      getEntry: (mediaId) => get().byMediaId[mediaId],
      listEntries: (limit = 12) =>
        Object.values(get().byMediaId)
          .sort(
            (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
          )
          .slice(0, limit),
      clearAll: () => set({ byMediaId: {} }),
    }),
    { name: "hyakutake-continue-watching" },
  ),
);