import clsx from "clsx";
import { useSearchParams } from "react-router-dom";

import { SEARCH_FILTERS, type SearchFilterId } from "@/features/search/search-filters";

type SearchFilterChipsProps = {
  query: string;
  activeFilter: SearchFilterId;
  className?: string;
};

export function SearchFilterChips({ query, activeFilter, className }: SearchFilterChipsProps) {
  const [, setSearchParams] = useSearchParams();

  if (!query.trim()) {
    return null;
  }

  const setFilter = (filter: SearchFilterId) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (filter === "all") {
          next.delete("filter");
        } else {
          next.set("filter", filter);
        }
        return next;
      },
      { replace: true },
    );
  };

  return (
    <div
      className={clsx(
        "flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {SEARCH_FILTERS.map((filter) => {
        const isActive = filter.id === activeFilter;
        return (
          <button
            key={filter.id}
            className={clsx(
              "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-foreground text-background"
                : "bg-default/55 text-foreground hover:bg-default/75",
            )}
            type="button"
            onClick={() => setFilter(filter.id)}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}