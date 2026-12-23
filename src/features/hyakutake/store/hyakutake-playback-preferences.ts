import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { HyakutakePlayOrder } from "@/features/hyakutake/types";

type HyakutakePlaybackPreferencesState = {
  autoplayNext: boolean;
  playOrder: HyakutakePlayOrder;
  setAutoplayNext: (value: boolean) => void;
  setPlayOrder: (order: HyakutakePlayOrder) => void;
};

export const useHyakutakePlaybackPreferences = create<HyakutakePlaybackPreferencesState>()(
  persist(
    (set) => ({
      autoplayNext: true,
      playOrder: "sequential",
      setAutoplayNext: (autoplayNext) => set({ autoplayNext }),
      setPlayOrder: (playOrder) => set({ playOrder }),
    }),
    { name: "hyakutake-playback-preferences" },
  ),
);