import type { SearchFilterId } from "@/features/search/search-filters";

export const EMPTY_SEARCH_PATH = "/search";

export function hasSearchQuery(query: string) {
  return query.trim().length > 0;
}

export function searchResultsPath(query: string, filter?: SearchFilterId) {
  const params = new URLSearchParams();
  const trimmed = query.trim();
  if (trimmed) {
    params.set("q", trimmed);
  }
  if (filter && filter !== "all") {
    params.set("filter", filter);
  }
  return params.toString() ? `/search?${params.toString()}` : EMPTY_SEARCH_PATH;
}

export function actorSearchResultsPath(actorId: number) {
  const params = new URLSearchParams({ actor_id: String(actorId) });
  return `/search?${params.toString()}`;
}

export function languageSearchResultsPath(languageId: number) {
  const params = new URLSearchParams({ language_id: String(languageId) });
  return `/search?${params.toString()}`;
}