export const LIBRARY_SIDEBAR_EXPANDED_WIDTH_PX = 338;
export const LIBRARY_SIDEBAR_COLLAPSED_WIDTH_PX = 72;
export const LIBRARY_SIDEBAR_COLLAPSED_STORAGE_KEY = "arhythm-library-sidebar-collapsed";

export const LIBRARY_SIDEBAR_PLAYLIST_LIMIT = 24;

export const LIBRARY_PATHS = {
  allPlaylists: "/library/playlists",
} as const;

export function playlistPath(playlistId: string | number) {
  return `/playlist/${playlistId}`;
}