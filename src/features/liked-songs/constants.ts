export const LIKED_SONGS_PLAYLIST_ID = "liked";
export const LIKED_SONGS_TITLE = "Liked Songs";

export function isLikedSongsPlaylistId(id: string | undefined) {
  return id === LIKED_SONGS_PLAYLIST_ID;
}