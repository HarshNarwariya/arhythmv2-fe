/** Raw GitHub mirror for legacy relative thumbnail / asset paths from the API. */
export const CATALOG_MEDIA_CDN_BASE =
  "https://raw.githubusercontent.com/harshcore/arsongs-src-copy/main";

/**
 * Turn a DB-relative path (e.g. `album-images/300x300/foo.jpg`) into a fetchable URL.
 * Already-absolute URLs are returned unchanged.
 */
export function resolveCatalogMediaUrl(
  relativePath: string | null | undefined,
): string | undefined {
  if (!relativePath?.trim()) {
    return undefined;
  }

  const trimmed = relativePath.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  const path = trimmed.startsWith("/") ? trimmed.slice(1) : trimmed;
  return `${CATALOG_MEDIA_CDN_BASE}/${path}`;
}

/** Resolve a song `url` field from the API to a playable audio URL. */
export function resolveCatalogAudioUrl(
  relativePath: string | null | undefined,
): string | undefined {
  return resolveCatalogMediaUrl(relativePath);
}