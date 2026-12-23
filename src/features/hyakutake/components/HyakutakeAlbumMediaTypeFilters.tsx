import clsx from "clsx";

import { hyakutakeMediaTypeLabel } from "@/features/hyakutake/lib/hyakutake-media-labels";
import type { HyakutakeAlbumMediaFilter, HyakutakeMediaTypeCounts } from "@/features/hyakutake/types";

const FILTER_TYPES = ["video", "audio", "image", "text", "pdf"] as const;

type HyakutakeAlbumMediaTypeFiltersProps = {
  activeFilter: HyakutakeAlbumMediaFilter;
  mediaCount: number;
  mediaTypeCounts?: HyakutakeMediaTypeCounts;
  onFilterChange: (filter: HyakutakeAlbumMediaFilter) => void;
};

function FilterPill({
  active,
  count,
  label,
  onPress,
}: {
  active: boolean;
  count: number;
  label: string;
  onPress: () => void;
}) {
  return (
    <button
      className={clsx(
        "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
        "focus-visible:outline-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        active
          ? "border-accent bg-accent text-accent-foreground shadow-sm"
          : "border-separator/80 bg-background text-foreground hover:bg-default/50",
      )}
      type="button"
      onClick={onPress}
    >
      {label}{" "}
      <span className={clsx("tabular-nums", active ? "opacity-95" : "text-muted font-medium")}>
        {count}
      </span>
    </button>
  );
}

export function HyakutakeAlbumMediaTypeFilters({
  activeFilter,
  mediaCount,
  mediaTypeCounts,
  onFilterChange,
}: HyakutakeAlbumMediaTypeFiltersProps) {
  const typeFilters = FILTER_TYPES.filter((type) => (mediaTypeCounts?.[type] ?? 0) > 0);

  if (mediaCount === 0 && typeFilters.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      <FilterPill
        active={activeFilter === "all"}
        count={mediaCount}
        label="All"
        onPress={() => onFilterChange("all")}
      />
      {typeFilters.map((type) => (
        <FilterPill
          key={type}
          active={activeFilter === type}
          count={mediaTypeCounts?.[type] ?? 0}
          label={hyakutakeMediaTypeLabel(type)}
          onPress={() => onFilterChange(type)}
        />
      ))}
    </div>
  );
}