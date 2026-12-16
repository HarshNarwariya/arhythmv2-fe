export const BROWSE_PATHS = {
  recommendedForToday: "/browse/recommended-for-today",
  popularAlbumsAndSingles: "/browse/popular-albums-and-singles",
  popularArtists: "/browse/popular-artists",
} as const;

export type BrowseSectionId = keyof typeof BROWSE_PATHS;

export const BROWSE_SECTION_ROUTE_PARAM = {
  recommendedForToday: "recommended-for-today",
  popularAlbumsAndSingles: "popular-albums-and-singles",
  popularArtists: "popular-artists",
} as const;

export type BrowseSectionSlug =
  (typeof BROWSE_SECTION_ROUTE_PARAM)[BrowseSectionId];

const SLUG_TO_ID: Record<BrowseSectionSlug, BrowseSectionId> = {
  "recommended-for-today": "recommendedForToday",
  "popular-albums-and-singles": "popularAlbumsAndSingles",
  "popular-artists": "popularArtists",
};

export function resolveBrowseSectionId(
  slug: string | undefined,
): BrowseSectionId | null {
  if (!slug || !(slug in SLUG_TO_ID)) {
    return null;
  }
  return SLUG_TO_ID[slug as BrowseSectionSlug];
}

export const BROWSE_PAGE_TITLES: Record<BrowseSectionId, string> = {
  recommendedForToday: "Recommended for today",
  popularAlbumsAndSingles: "Popular albums and singles",
  popularArtists: "Popular artists",
};