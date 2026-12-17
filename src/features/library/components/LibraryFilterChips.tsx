import { Chip } from "@heroui/react";

import { LIBRARY_FILTERS } from "@/features/library/data/library-filters";
import type { LibraryFilterId } from "@/features/library/types";

type LibraryFilterChipsProps = {
  activeFilter: LibraryFilterId;
};

export function LibraryFilterChips({ activeFilter }: LibraryFilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {LIBRARY_FILTERS.map((filter) => (
        <Chip
          key={filter.id}
          className={activeFilter === filter.id ? "" : "opacity-80"}
          color="default"
          size="sm"
          variant={activeFilter === filter.id ? "secondary" : "soft"}
        >
          {filter.label}
        </Chip>
      ))}
    </div>
  );
}