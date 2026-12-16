import clsx from "clsx";
import { useState } from "react";

import { HOME_FEED_FILTERS } from "@/features/home/data/home-feed-filters";
import type { HomeFeedFilterId } from "@/features/home/types";

export function HomeFeedFilterBadges() {
  const [activeFilter, setActiveFilter] = useState<HomeFeedFilterId>("all");

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Browse categories">
      {HOME_FEED_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;

        return (
          <button
            key={filter.id}
            aria-selected={isActive}
            className={clsx(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-foreground text-background"
                : "bg-default/40 text-foreground hover:bg-default/55",
            )}
            role="tab"
            type="button"
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}