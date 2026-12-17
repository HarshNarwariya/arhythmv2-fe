const SUGGESTION_SUFFIXES = ["top hits", "new song", "song", "hits"] as const;

export function buildSearchSuggestions(query: string, max = 4): string[] {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }
  return SUGGESTION_SUFFIXES.slice(0, max).map((suffix) => `${trimmed} ${suffix}`);
}