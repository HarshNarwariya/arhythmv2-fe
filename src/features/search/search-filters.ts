export const SEARCH_FILTERS = [
  { id: "all", label: "All" },
  { id: "songs", label: "Songs" },
  { id: "albums", label: "Albums" },
  { id: "artists", label: "Artists" },
  { id: "actors", label: "Actors" },
  { id: "languages", label: "Languages" },
] as const;

export type SearchFilterId = (typeof SEARCH_FILTERS)[number]["id"];

export function parseSearchFilter(value: string | null): SearchFilterId {
  if (value && SEARCH_FILTERS.some((filter) => filter.id === value)) {
    return value as SearchFilterId;
  }
  return "all";
}