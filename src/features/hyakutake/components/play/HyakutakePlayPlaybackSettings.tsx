import { Checkbox } from "@heroui/react";
import clsx from "clsx";

import { useHyakutakePlaybackPreferences } from "@/features/hyakutake/store/hyakutake-playback-preferences";
import type { HyakutakePlayOrder } from "@/features/hyakutake/types";

const ORDER_OPTIONS: { value: HyakutakePlayOrder; label: string }[] = [
  { value: "sequential", label: "In order" },
  { value: "random", label: "Random" },
];

export function HyakutakePlayPlaybackSettings() {
  const autoplayNext = useHyakutakePlaybackPreferences((state) => state.autoplayNext);
  const playOrder = useHyakutakePlaybackPreferences((state) => state.playOrder);
  const setAutoplayNext = useHyakutakePlaybackPreferences((state) => state.setAutoplayNext);
  const setPlayOrder = useHyakutakePlaybackPreferences((state) => state.setPlayOrder);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Checkbox isSelected={autoplayNext} onChange={setAutoplayNext}>
        Autoplay next
      </Checkbox>
      <div
        className="bg-default/40 border-separator/60 inline-flex rounded-full border p-1"
        role="group"
        aria-label="Playback order"
      >
        {ORDER_OPTIONS.map((option) => {
          const active = playOrder === option.value;
          return (
            <button
              key={option.value}
              className={clsx(
                "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                "focus-visible:outline-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                active
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "text-muted hover:text-foreground",
              )}
              type="button"
              onClick={() => setPlayOrder(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}